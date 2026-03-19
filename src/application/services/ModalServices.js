import ModalPort from '../../ports/ModalPort.js';

export default class ModalService extends ModalPort {
    async confirm(message) {
        return new Promise((resolve) => {
            const modal = document.getElementById('confirmModal');
            const msg = document.getElementById('modalMessage');
            const confirmBtn = document.getElementById('confirmBtn');
            const cancelBtn = document.getElementById('cancelBtn');

            msg.innerText = message;
            modal.classList.remove('hidden');

            const cleanup = () => {
                modal.classList.add('hidden');
                confirmBtn.onclick = null;
                cancelBtn.onclick = null;
            };

            confirmBtn.onclick = () => {
                cleanup();
                resolve(true);
            };

            cancelBtn.onclick = () => {
                cleanup();
                resolve(false);
            };
        });
    }
}
