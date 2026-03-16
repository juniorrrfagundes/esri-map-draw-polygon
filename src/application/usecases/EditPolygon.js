export default class EditPolygon {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        return await this.mapService.editPolygon();
    }
}
