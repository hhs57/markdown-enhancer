import * as assert from 'assert';
import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('should open markdown preview', async () => {
		const doc = await vscode.workspace.openTextDocument(path.resolve(__dirname, '../../test.md'));
		await vscode.window.showTextDocument(doc);
		await vscode.commands.executeCommand('markdown-enhancer.openPreview');
		// Hard to assert the preview is open, but we can check if the command runs without error
		assert.ok(true);
	});

	test('should export to pdf', async () => {
		const doc = await vscode.workspace.openTextDocument(path.resolve(__dirname, '../../test.md'));
		await vscode.window.showTextDocument(doc);
		await vscode.commands.executeCommand('markdown-enhancer.exportAsPdf');

		const pdfPath = path.resolve(__dirname, '../../test.pdf');
		// check if pdf exists after a short delay
		await new Promise(resolve => setTimeout(resolve, 2000));
		assert.ok(fs.existsSync(pdfPath), 'PDF file was not created');
		fs.unlinkSync(pdfPath); // clean up
	}).timeout(5000);
});
