export default class MapService {
    constructor(mapPort) {
        this.mapPort = mapPort;
        this.view = null;
    }

    async initialize(containerId, extent) {
        this.view = await this.mapPort.initialize(containerId, extent);
        console.log('Service Initialize');
    }

    async drawPolygon() {
        return await this.mapPort.drawPolygon();
    }

    async editPolygon() {
        return await this.mapPort.editPolygon();
    }

    async deletePolygon() {
        return await this.mapPort.deletePolygon();
    }

    async deleteAllPolygons() {
        return await this.mapPort.deleteAllPolygons();
    }

    async getPolygonGeoJSON(wkid) {
        return await this.mapPort.getPolygonGeoJSON(wkid);
    }

    async addGeoJSONToMap(geojson) {
        return await this.mapPort.addGeoJSONToMap(geojson);
    }

    getView() {
        return this.view;
    }
}
