export default class DeleteAllPolygons {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        return await this.mapService.deleteAllPolygons();
    }
}
