// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as puppeteer from 'puppeteer';
const md = require('markdown-it')();

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "markdown-enhancer" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with registerCommand
	// The commandId parameter must match the command field in package.json
	const helloWorldCommand = vscode.commands.registerCommand('markdown-enhancer.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from markdown-enhancer!');
	});

	const openPreviewCommand = vscode.commands.registerCommand('markdown-enhancer.openPreview', () => {
		vscode.commands.executeCommand('markdown.showPreviewToSide');
	});

	const exportAsPdfCommand = vscode.commands.registerCommand('markdown-enhancer.exportAsPdf', async () => {
	       const activeEditor = vscode.window.activeTextEditor;
	       if (!activeEditor || activeEditor.document.languageId !== 'markdown') {
	           vscode.window.showErrorMessage('没有活动的Markdown文件。');
	           return;
	       }

	       const doc = activeEditor.document;
	       const content = doc.getText();
	       const htmlContent = md.render(content);
	       const pdfPath = doc.uri.fsPath.replace(/\.md$/, '.pdf');

	       try {
	           vscode.window.withProgress({
	               location: vscode.ProgressLocation.Notification,
	               title: "正在导出PDF...",
	               cancellable: false
	           }, async (progress) => {
	               const browser = await puppeteer.launch({ headless: true });
	               const page = await browser.newPage();
	               await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
	               await page.pdf({ path: pdfPath, format: 'A4' });
	               await browser.close();
	               vscode.window.showInformationMessage(`成功导出PDF: ${pdfPath}`);
	           });
	       } catch (error) {
	           console.error(error);
	           vscode.window.showErrorMessage('导出PDF失败，请查看控制台日志。');
	       }
	   });

		  const showSyntaxHelperCommand = vscode.commands.registerCommand('markdown-enhancer.showSyntaxHelper', async () => {
		      const editor = vscode.window.activeTextEditor;
		      if (!editor) {
		          return;
		      }

		      const items = [
		          { label: '一级标题', description: '# 标题', snippet: '# ' },
		          { label: '二级标题', description: '## 标题', snippet: '## ' },
		          { label: '三级标题', description: '### 标题', snippet: '### ' },
		          { label: '粗体', description: '**粗体**', snippet: '**${1:文本}**' },
		          { label: '斜体', description: '*斜体*', snippet: '*${1:文本}*' },
		          { label: '删除线', description: '~~删除线~~', snippet: '~~${1:文本}~~' },
		          { label: '引用', description: '> 引用', snippet: '> ' },
		          { label: '链接', description: '[文本](链接)', snippet: '[${1:文本}](${2:链接})' },
		          { label: '图片', description: '![替代文本](图片链接)', snippet: '![${1:替代文本}](${2:图片链接})' },
		          { label: '无序列表', description: '- 列表项', snippet: '- ' },
		          { label: '有序列表', description: '1. 列表项', snippet: '1. ' },
		          { label: '代码块', description: '```代码```', snippet: '```${1:语言}\n$2\n```' },
		          { label: '水平分割线', description: '---', snippet: '---' },
		      ];

		      const selected = await vscode.window.showQuickPick(items, {
		          placeHolder: '请选择要插入的Markdown语法',
		      });

		      if (selected) {
		          editor.insertSnippet(new vscode.SnippetString(selected.snippet));
		      }
		  });

	context.subscriptions.push(helloWorldCommand, openPreviewCommand, exportAsPdfCommand, showSyntaxHelperCommand);
}

// This method is called when your extension is deactivated
export function deactivate() {}
