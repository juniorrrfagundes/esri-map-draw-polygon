export default class InitializeMap {
    constructor(mapService) {
        this.mapService = mapService;
    }

    async execute(containerId) {
        const extent = {
            xmin: -60,
            ymin: -30,
            xmax: -40,
            ymax: -10,
            spatialReference: { wkid: 4326 },
        };

        await this.mapService.initialize(containerId, extent);
        console.log('Use Case: Execute');
    }
}
