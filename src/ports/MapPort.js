export default class MapPort {
    async initialize(containerId, extent) {
        throw new Error('Method not implemented');
    }

    async drawPolygon() {
        throw new Error('Method not implemented');
    }

    async deletePolygon() {
        throw new Error('Method not implemented');
    }

    async editPolygon() {
        throw new Error('Method not implemented');
    }

    async deleteAllPolygons() {
        throw new Error('Method not implemented');
    }

    async getPolygonGeoJSON(wkid) {
        throw new Error('Method not implemented');
    }

    async addGeoJSONToMap(geojson) {
        throw new Error('Method not implemented');
    }
}
