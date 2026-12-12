const KB = 1024;
const MB = 1024 * 1024;

/**
 * ファイルサイズを人間が読める形式にフォーマットする。
 * 1 KB 未満はバイトの整数、1 MB 未満は KB、それ以上は MB として小数点第 1 位まで表示する。
 */
export function formatFileSize(bytes: number): string {
  if (bytes < KB) {
    return `${bytes} B`;
  }
  if (bytes < MB) {
    return `${(bytes / KB).toFixed(1)} KB`;
  }
  return `${(bytes / MB).toFixed(1)} MB`;
}
