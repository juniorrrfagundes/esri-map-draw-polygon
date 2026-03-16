export default class DeletePolygon {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        return await this.mapService.deletePolygon();
    }
}
