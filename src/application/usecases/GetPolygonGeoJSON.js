export default class GetPolygonGeoJSON {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        const geojson = await this.mapService.getPolygonGeoJSON();
        await this.mapService.deleteAllPolygons();
        await this.mapService.addGeoJSONToMap(geojson);
        return geojson;
    }
}
