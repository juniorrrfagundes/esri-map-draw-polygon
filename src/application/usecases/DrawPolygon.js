export default class DrawPolygon {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        return await this.mapService.drawPolygon();
    }
}
