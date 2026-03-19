export default class GetPolygonGeoJSON {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        const wkid = 4326;
        const geojson = await this.mapService.getPolygonGeoJSON(wkid);
        await this.mapService.deleteAllPolygons();
        await this.mapService.addGeoJSONToMap(geojson);
        return geojson;
    }
}
