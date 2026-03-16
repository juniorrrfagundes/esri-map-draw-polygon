export default class GetPolygonGeoJSON {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        return await this.mapService.getPolygonGeoJSON();
    }
}
