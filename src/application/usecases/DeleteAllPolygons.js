export default class DeleteAllPolygons {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute() {
        if (!confirm('Deseja excluir todos os polígonos?')) return;

        return await this.mapService.deleteAllPolygons();
    }
}
