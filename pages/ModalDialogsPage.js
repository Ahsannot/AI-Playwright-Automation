import { BasePage } from './BasePage.js';
// Encapsulate modal dialogs locators and actions used by modal-dialogs.spec.js.
export class ModalDialogsPage extends BasePage {

  // Build Modal Dialogs locators from the browser tab supplied by the modalDialogsPage fixture.
    constructor(page) {

    // Store the fixture-provided browser tab on the shared BasePage parent.
    super(page);

    // --------------------Locators------------------------

    // --------------------Start of Dialogs Section------------------------
    // --------------------Modal Dialogs Section------------------------

    // Modal button to open the modal dialog.
    this.openModalButton = page.getByRole('button', {
        name: 'Open Modal',
    });

    // The dialog is a native role; scope it by its visible heading because it has no accessible-name attribute.
    this.sampleModalDialog = page.getByRole('dialog').filter({
        has: page.getByRole('heading', {
            name: 'Sample Modal',
            level: 3,
            exact: true,
        }),
    });

    this.modalTextarea = this.sampleModalDialog.getByRole('textbox', {
        name: 'Type something...',
        exact: true,
    });

    // Confirm control used to submit feedback from the sample modal.
    this.confirmButton = this.sampleModalDialog.getByRole('button', {
        name: 'Confirm',
        exact: true,
    });
    
    // --------------------Confirm Modal Dialog Section------------------------

    // Confirm modal button to open the modal dialog.
    this.confirmModalButton = page.getByRole('button', {
        name: 'Confirm Dialog',
    });

    // The dialog is a native role; scope it by its visible heading because it has no accessible-name attribute.
    this.confirmModalDialog = page.getByRole('dialog').filter({
        has: page.getByRole('heading', {
            name: 'Confirm Action',
            level: 3,
            exact: true,
        }),
    });

     // Confirm control used to submit feedback from the sample modal.
    this.confirmModalConfirmButton = this.confirmModalDialog.getByRole('button', {
        name: 'Confirm',
        exact: true,
    });

    // --------------------Prompt Modal Dialog Section ------------------------

    // Confirm modal button to open the modal dialog.
    this.promptModalButton = page.getByRole('button', {
        name: 'Prompt Dialog',
    });

    // The dialog is a native role; scope it by its visible heading because it has no accessible-name attribute.
    this.promptModalDialog = page.getByRole('dialog').filter({
        has: page.getByRole('heading', {
            name: 'Enter Your Name',
            level: 3,
            exact: true,
        }),
    });

    this.promptModalTextarea = this.promptModalDialog.getByRole('textbox', {
        name: 'Type your name...',
        exact: true,
    });

     // Confirm control used to submit feedback from the sample modal.
    this.promptModalConfirmButton = this.promptModalDialog.getByRole('button', {
        name: 'Confirm',
        exact: true,
    });
     // --------------------End of Dialogs Section------------------------
    
     // JS Alert button to open the alert.
    this.alertButton = page.getByRole('button', {
        name: 'window.alert()',
    });
    
     // JS Confirm Alert button to open the alert.
    this.confirmAlertButton = page.getByRole('button', {
        name: 'window.confirm()',
    });

    // JS Prompt Alert button to open the alert.
    this.promptAlertButton = page.getByRole('button', {
        name: 'window.prompt()',
    });

    }
    
    // --------------------Actions------------------------


    // Shared helper called by form actions and tests before interacting with or inspecting elements.
    async center(locator) {
    await locator.scrollIntoViewIfNeeded();
    await locator.evaluate((element) => {
      // Center the element, then fail explicitly if it remains more than 80px from viewport center.
    element.scrollIntoView({ block: 'center', inline: 'center' });

    const rect = element.getBoundingClientRect();
    const elementCenter = rect.top + rect.height / 2;
    const viewportCenter = element.ownerDocument.defaultView.innerHeight / 2;
        if (Math.abs(elementCenter - viewportCenter) > 80) {
        throw new Error('Target element could not be centered in the viewport.');
            }
        });
    }

    // Shared input helper called by required/optional form methods and direct field tests.
    async fillField(locator, value) {
    await this.center(locator);
    await locator.fill(value);
    }

    // ---------------------Start of Modal Dialogs Actions------------------------
    // --------------------Modal Dialogs Actions------------------------

    // Click the button to open the modal dialog.
    async openModalDialog() {
        await this.center(this.openModalButton);
        await this.openModalButton.click();
    }

    // Check if the modal dialog is visible.
    async isModalDialogVisible() {
        return await this.sampleModalDialog.isVisible();
    }

    // Fill the modal dialog textarea with the provided value.
    async fillModalTextarea(value) {
        await this.center(this.modalTextarea);
        await this.modalTextarea.fill(value);
    }

    // Get the value of the modal dialog textarea.
    async getModalTextareaValue() {
        await this.center(this.modalTextarea);
        return await this.modalTextarea.inputValue();
    }

    // Submit the sample modal feedback; called by modal-dialogs.spec.js.
    async submitModalForm() {
        await this.confirmButton.scrollIntoViewIfNeeded();
        await this.confirmButton.click();
    }

    // --------------------Confirm Modal Dialog Actions------------------------

    // Click the button to open the modal dialog.
    async confirmModalDialogButton() {
        await this.center(this.confirmModalButton);
        await this.confirmModalButton.click();
    }
    
    // Check if the modal dialog is visible.
    async isConfirmModalDialogVisible() {
        return await this.confirmModalDialog.isVisible();
    }

    // Submit the sample modal feedback; called by modal-dialogs.spec.js.
    async confirmModalForm() {
        await this.confirmModalConfirmButton.scrollIntoViewIfNeeded();
        await this.confirmModalConfirmButton.click();
    }

    // --------------------Prompt Modal Dialog Actions------------------------

    // Click the button to open the modal dialog.
    async promptModalDialogButton() {
        await this.center(this.promptModalButton);
        await this.promptModalButton.click();
    }
    
    // Check if the modal dialog is visible.
    async isPromptModalDialogVisible() {
        return await this.promptModalDialog.isVisible();
    }

    // Fill the prompt modal dialog textarea with the provided value.
    async fillPromptModalTextarea(value) {
        await this.center(this.promptModalTextarea);
        await this.promptModalTextarea.fill(value);
    }

    // Get the value of the prompt modal dialog textarea.
    async getPromptModalTextareaValue() {
        await this.center(this.promptModalTextarea);
        return await this.promptModalTextarea.inputValue();
    }

    // Submit the sample modal feedback; called by modal-dialogs.spec.js.
    async promptModalForm() {
        await this.promptModalConfirmButton.scrollIntoViewIfNeeded();
        await this.promptModalConfirmButton.click();
    }

    // --------------------End of Modal Dialogs Actions------------------------

    // Click the window.alert() control and accept the native browser dialog.
    async windowAlert() {
        const dialogPromise = this.page.waitForEvent('dialog');
        const resultPromise = dialogPromise.then(async (dialog) => {
            const result = {
                type: dialog.type(),
                message: dialog.message(),
            };
            await dialog.accept();
            return result;
        });
        await this.alertButton.click();
        return await resultPromise;
    }

    // Click window.confirm(), then accept or dismiss the native browser dialog.
    async windowConfirm(action = 'accept') {
        const dialogPromise = this.page.waitForEvent('dialog');
        const resultPromise = dialogPromise.then(async (dialog) => {
            const result = {
                type: dialog.type(),
                message: dialog.message(),
            };

            if (action === 'dismiss') {
                await dialog.dismiss();
            } else {
                await dialog.accept();
            }

            return result;
        });
        await this.confirmAlertButton.click();
        return await resultPromise;
    }

    // Click window.prompt(), enter text when accepted, and handle the native dialog.
    async windowPrompt(promptText = '', action = 'accept') {
        const dialogPromise = this.page.waitForEvent('dialog');
        const resultPromise = dialogPromise.then(async (dialog) => {
            const result = {
                type: dialog.type(),
                message: dialog.message(),
                response: action === 'dismiss' ? null : promptText,
            };

            if (action === 'dismiss') {
                await dialog.dismiss();
            } else {
                await dialog.accept(promptText);
            }

            return result;
        });
        await this.promptAlertButton.click();
        return await resultPromise;
    }
}