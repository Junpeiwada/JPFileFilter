import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("jpfilefilter.open", async () => {
      // list.find はフォーカス中のツリーに効くので、先にエクスプローラーへフォーカスを移す
      await vscode.commands.executeCommand("workbench.files.action.focusFilesExplorer");
      // ⌥⌘F 相当。漏斗アイコン（フィルタモード）の ON/OFF は VS Code 側が記憶する
      await vscode.commands.executeCommand("list.find");
    })
  );
}

export function deactivate(): void {}
