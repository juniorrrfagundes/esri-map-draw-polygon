export default class DeleteAllPolygons {
    constructor(mapService, modalPort) {
        this.mapService = mapService;
        this.modalPort = modalPort;
    }

    async execute() {
        const confirmed = await this.modalPort.confirm(
            'Deseja excluir todos os polígonos?'
        );

        if (!confirmed) return;

        return await this.mapService.deleteAllPolygons();
    }
}
