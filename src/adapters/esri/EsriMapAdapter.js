import MapPort from '../../ports/MapPort.js';

export default class EsriMapAdapter extends MapPort {
    constructor() {
        super();
        this.view = null;
        this.graphicsLayer = null;
        this.sketch = null;
        this.selectedGraphic = null;
        this.hoverGraphic = null;
    }

    async initialize(containerId, extent) {
        const [Map, MapView, Extent, SketchViewModel, GraphicsLayer] =
            await new Promise((resolve) => {
                require([
                    'esri/Map',
                    'esri/views/MapView',
                    'esri/geometry/Extent',
                    'esri/widgets/Sketch/SketchViewModel',
                    'esri/layers/GraphicsLayer',
                ], (...modules) => resolve(modules));
            });

        this._createSymbols();

        const map = this._createMap(Map);

        this.view = this._createView(MapView, map, containerId, extent, Extent);

        this.graphicsLayer = this._createGraphicsLayer(GraphicsLayer);

        this.sketch = this._createSketch(SketchViewModel);

        this._registerClickEvent();

        this._registerHoverEvent();

        this._registerDoubleClickEvent();
    }

    _createSymbols() {
        this.defaultSymbol = {
            type: 'simple-fill',
            color: [255, 0, 0, 0.15],
            outline: { color: [255, 0, 0], width: 2 },
        };

        this.hoverSymbol = {
            type: 'simple-fill',
            color: [100, 180, 255, 0.15],
            outline: { color: [100, 180, 255], width: 3 },
        };

        this.selectedSymbol = {
            type: 'simple-fill',
            color: [0, 120, 255, 0.15],
            outline: { color: [0, 120, 255], width: 4 },
        };
    }

    _createMap(Map) {
        return new Map({
            basemap: 'streets',
        });
    }

    _createView(MapView, map, containerId, extent, Extent) {
        return new MapView({
            container: containerId,
            map: map,
            zoom: 4,
            extent: new Extent(extent),
        });
    }

    _createGraphicsLayer(GraphicsLayer) {
        const layer = new GraphicsLayer({ id: 'draw-layer' });

        this.view.map.add(layer);

        return layer;
    }

    _createSketch(SketchViewModel) {
        const sketch = new SketchViewModel({
            view: this.view,
            layer: this.graphicsLayer,
            updateOnGraphicClick: true,
        });

        sketch.on('create', (event) => {
            if (event.state === 'complete') {
                console.log('polygon criado', event.graphic);
            }
        });

        return sketch;
    }

    _registerClickEvent() {
        this.view.on('click', async (event) => {
            const hit = await this.view.hitTest(event);

            const result = hit.results.find(
                (r) => r.graphic.layer === this.graphicsLayer
            );

            if (!result) return;

            this._selectGraphic(result.graphic);
        });
    }

    _registerHoverEvent() {
        this.view.on('pointer-move', async (event) => {
            const hit = await this.view.hitTest(event);

            const result = hit.results.find(
                (r) => r.graphic.layer === this.graphicsLayer
            );

            this.view.container.style.cursor = result ? 'pointer' : 'default';

            if (!result) {
                this._clearHover();
                return;
            }

            const graphic = result.graphic;

            if (graphic === this.selectedGraphic) return;

            this._setHover(graphic);
        });
    }

    _selectGraphic(graphic) {
        if (this.selectedGraphic) {
            this.selectedGraphic.symbol = this.defaultSymbol;
        }

        this.selectedGraphic = graphic;

        this.selectedGraphic.symbol = this.selectedSymbol;
    }

    _setHover(graphic) {
        if (this.hoverGraphic && this.hoverGraphic !== this.selectedGraphic) {
            this.hoverGraphic.symbol = this.defaultSymbol;
        }

        this.hoverGraphic = graphic;

        this.hoverGraphic.symbol = this.hoverSymbol;
    }

    _clearHover() {
        if (this.hoverGraphic && this.hoverGraphic !== this.selectedGraphic) {
            this.hoverGraphic.symbol = this.defaultSymbol;
        }

        this.hoverGraphic = null;
    }

    drawPolygon() {
        this.sketch.create('polygon');
    }

    editPolygon() {
        if (!this.selectedGraphic) return;
        this.sketch.update(this.selectedGraphic);
    }

    deletePolygon() {
        if (!this.selectedGraphic) return;
        this.graphicsLayer.remove(this.selectedGraphic);
        this.selectedGraphic = null;
    }

    deleteAllPolygons() {
        if (!this.graphicsLayer) return;

        this.graphicsLayer.removeAll();

        this.selectedGraphic = null;
        this.hoverGraphic = null;
    }

    _registerDoubleClickEvent() {
        this.view.on('double-click', (event) => {
            event.stopPropagation();

            this._clearSelection();
        });
    }

    _clearSelection() {
        if (!this.selectedGraphic) return;

        this.selectedGraphic.symbol = this.defaultSymbol;

        this.selectedGraphic = null;
    }

    async getPolygonGeoJSON(wkid) {
        const [projection] = await new Promise((resolve) => {
            require(['esri/geometry/projection'], (...modules) =>
                resolve(modules));
        });

        if (!this.graphicsLayer) return null;

        await projection.load();
        const polygons = [];
        this.graphicsLayer.graphics.forEach((graphic) => {
            let geometry = graphic.geometry;

            if (!geometry) return null;
            geometry = projection.project(geometry, { wkid: 4326 });
            polygons.push(geometry.rings);
        });

        const geojson = {
            type: 'Feature',
            geometry: {
                type: 'MultiPolygon',
                coordinates: polygons,
            },
            properties: {},
        };

        return geojson;
    }

    async addGeoJSONToMap(geojson) {
        const [Graphic, Polygon, projection] = await new Promise((resolve) => {
            require([
                'esri/Graphic',
                'esri/geometry/Polygon',
                'esri/geometry/projection',
            ], (...modules) => resolve(modules));
        });
        if (!geojson || geojson.type !== 'Feature') return;
        await projection.load();
        const geometry = geojson.geometry;
        if (geometry.type !== 'MultiPolygon') return;
        geometry.coordinates.forEach((polygonsCoords) => {
            let polygon = new Polygon({
                rings: polygonsCoords,
            });

            polygon = projection.project(polygon, this.view.spatialReference);
            const graphic = new Graphic({
                geometry: polygon,
                symbol: {
                    type: 'simple-fill',
                    color: [169, 92, 104],
                    outline: { color: [169, 92, 104], width: 3 },
                },
            });
            this.graphicsLayer.add(graphic);
        });

        this.view.goTo(this.graphicsLayer.graphics);
        return true;
    }
}
