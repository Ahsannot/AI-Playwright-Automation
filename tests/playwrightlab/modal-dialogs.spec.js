import { expect, test } from '../../fixtures/test-fixtures.js';

// modal dialogs tests navigate to this external practice page.
const modalDialogsUrl = 'https://playwrightlab.github.io/index.html';

test.describe('Modal Dialogs', () => {
    test('completes the Modal Dialogs workflow', async ({ modalDialogsPage, page }) => {
        // Arrange: Open the practice page and prepare the Modal Dialogs feature.
        await page.goto(modalDialogsUrl);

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
    })
});
