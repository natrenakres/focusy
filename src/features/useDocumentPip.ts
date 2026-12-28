import { onScopeDispose, shallowRef } from "vue";

export const isPipSupported = "documentPictureInPicture" in window;

/**
 * Opens a Document Picture-in-Picture window that carries the app's styles.
 * Render into it with `<Teleport :to="pipWindow.document.body">`.
 */
export function useDocumentPip() {
    const pipWindow = shallowRef<Window | null>(null);
    let disposed = false;

    async function open(options: DocumentPictureInPictureOptions) {
        if (!window.documentPictureInPicture || pipWindow.value) return;

        const pip = await window.documentPictureInPicture.requestWindow(options);

        // The owner may have been unmounted while the window was opening.
        if (disposed) {
            pip.close();
            return;
        }

        preparePipDocument(pip.document);
        // Fires for both close() and the window's own close button.
        pip.addEventListener("pagehide", () => {
            if (pipWindow.value === pip) pipWindow.value = null;
        }, { once: true });
        pipWindow.value = pip;
    }

    function close() {
        pipWindow.value?.close();
    }

    onScopeDispose(() => {
        disposed = true;
        close();
    });

    return { pipWindow, open, close };
}

// The PiP window is a separate, empty document: it inherits none of our styles.
function preparePipDocument(target: Document) {
    target.title = "Focusy";
    target.documentElement.lang = document.documentElement.lang;
    target.documentElement.className = document.documentElement.className;

    document.head
        .querySelectorAll('style, link[rel="stylesheet"]')
        .forEach((node) => target.head.append(target.importNode(node, true)));
}
