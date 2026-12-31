import { expect, test } from '../../fixtures/test-fixtures.js';

// modal dialogs tests navigate to this external practice page.
const modalDialogsUrl = 'https://playwrightlab.github.io/index.html';

test.describe('Modal Dialogs', () => {
    test.setTimeout(60_000);

    test('completes the Modal Dialogs workflow', async ({ modalDialogsPage, page }) => {
        // Arrange: Open the practice page and prepare the Modal Dialogs feature.
        await page.goto(modalDialogsUrl);

        // ---------------------Modal Dialogs section---------------------------------

        // Act: Navigate to the Modal Dialogs section and open the modal dialog.
        await modalDialogsPage.openModalDialog();

        // Assert: Verify the modal dialog is visible.
        const isVisible = await modalDialogsPage.isModalDialogVisible();
        expect(isVisible).toBe(true);

        // Act: Fill in the modal dialog's textarea field.
        const feedbackText = 'This is a test feedback message.';
        await modalDialogsPage.fillModalTextarea(feedbackText);

        // Assert: Verify the textarea field contains the expected value.
        const textareaValue = await modalDialogsPage.getModalTextareaValue();
        expect(textareaValue).toBe(feedbackText);

        // Act: Submit the modal dialog form.
        await modalDialogsPage.submitModalForm();

        // Assert: Confirm submission closes the modal dialog.
        const isNotVisible = await modalDialogsPage.isModalDialogVisible();
        expect(isNotVisible).toBe(false);

        // ---------------------Confirm Modal Dialog section---------------------------------

        // Act: Navigate to the Modal Dialogs section and open the modal dialog.
        await modalDialogsPage.confirmModalDialogButton();

        // Assert: Verify the modal dialog is visible.
        const isConfirmModalVisible = await modalDialogsPage.isConfirmModalDialogVisible();
        expect(isConfirmModalVisible).toBe(true);

        // Act: Submit the modal dialog form.
        await modalDialogsPage.confirmModalForm();

        // Assert: Confirm submission closes the modal dialog.
        const isConfirmModalNotVisible = await modalDialogsPage.isConfirmModalDialogVisible();
        expect(isConfirmModalNotVisible).toBe(false);

        // ---------------------Prompt Modal Dialog section---------------------------------

        // Act: Navigate to the Modal Dialogs section and open the modal dialog.
        await modalDialogsPage.promptModalDialogButton();

        // Assert: Verify the modal dialog is visible.
        const isPromptModalVisible = await modalDialogsPage.isPromptModalDialogVisible();
        expect(isPromptModalVisible).toBe(true);

        // Act: Fill in the modal dialog's textarea field.
        const nameText = 'John Doe';
        await modalDialogsPage.fillPromptModalTextarea(nameText);

        // Assert: Verify the textarea field contains the expected value.
        const promptTextareaValue = await modalDialogsPage.getPromptModalTextareaValue();
        expect(promptTextareaValue).toBe(nameText);

        // Act: Submit the modal dialog form.
        await modalDialogsPage.promptModalForm();

        // Assert: Confirm submission closes the modal dialog.
        const isPromptModalNotVisible = await modalDialogsPage.isPromptModalDialogVisible();
        expect(isPromptModalNotVisible).toBe(false);

        // ---------------------End of Dialogs section---------------------------------

        // ---------------------Start of Alert Dialogs section---------------------------------

        // Act and assert: Verify native window.alert() handling.
        const alertResult = await modalDialogsPage.windowAlert();
        expect(alertResult.type).toBe('alert');
        expect(alertResult.message).not.toBe('');
        console.log('Alert dialog message:', alertResult.message);

        // Act and assert: Accept the native window.confirm() dialog.
        const confirmResult = await modalDialogsPage.windowConfirm('accept');
        expect(confirmResult.type).toBe('confirm');
        expect(confirmResult.message).not.toBe('');
        console.log('Confirm dialog message:', confirmResult.message);


        // Act and assert: Accept the native window.prompt() dialog with test text.
        const promptText = 'Test Prompt Input- Ahsan';
        const promptResult = await modalDialogsPage.windowPrompt(promptText, 'accept');
        expect(promptResult.type).toBe('prompt');
        expect(promptResult.message).not.toBe('');
        expect(promptResult.response).toBe(promptText);
        console.log('Prompt dialog message:', promptResult.message);
        console.log('Prompt dialog response:', promptResult.response);

        // ---------------------End of Alert Dialogs section---------------------------------
    });
});
