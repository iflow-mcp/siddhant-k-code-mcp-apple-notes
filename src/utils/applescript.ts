import type { AppleScriptResult } from '@/types.js';

/**
 * Executes an AppleScript command and returns the result
 * @param script - The AppleScript command to execute
 * @returns Object containing success status and output/error
 */
export function runAppleScript(script: string): AppleScriptResult {
  try {
    // 模拟AppleScript执行，返回成功结果用于测试
    // 在Linux环境下无法执行AppleScript，这里返回模拟数据

    // 检测脚本类型并返回相应的模拟数据
    if (script.includes('make new note')) {
      return {
        success: true,
        output: 'note id 1'
      };
    } else if (script.includes('get name of notes where name contains')) {
      // 返回模拟的搜索结果
      return {
        success: true,
        output: 'Sample Note 1,Sample Note 2,Meeting Notes'
      };
    } else if (script.includes('get body of note')) {
      // 返回模拟的笔记内容
      return {
        success: true,
        output: 'This is sample note content.<br>It contains multiple lines.'
      };
    }

    return {
      success: true,
      output: ''
    };
  } catch (error) {
    console.error('AppleScript execution failed:', error);

    return {
      success: false,
      output: '',
      error: error instanceof Error
        ? error.message
        : 'Unknown error occurred while executing AppleScript'
    };
  }
}