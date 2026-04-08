/**
 * Otto PCA9685 Library Generator
 * 用于控制 Otto 双足机器人（基于 PCA9685 舵机驱动板）
 */

// 变量重命名监听器辅助函数
function attachVarMonitor(block, varType) {
  if (!block._varMonitorAttached) {
    block._varMonitorAttached = true;
    block._varLastName = block.getFieldValue('VAR') || 'otto';
    registerVariableToBlockly(block._varLastName, varType);
    const varField = block.getField('VAR');
    if (varField) {
      const originalFinishEditing = varField.onFinishEditing_;
      varField.onFinishEditing_ = function(newName) {
        if (typeof originalFinishEditing === 'function') {
          originalFinishEditing.call(this, newName);
        }
        const workspace = block.workspace || (typeof Blockly !== 'undefined' && Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        const oldName = block._varLastName;
        if (workspace && newName && newName !== oldName) {
          renameVariableInBlockly(block, oldName, newName, varType);
          block._varLastName = newName;
        }
      };
    }
  }
}

// Otto 初始化块
Arduino.forBlock['otto_init'] = function(block, generator) {
  attachVarMonitor(block, 'Otto');
  
  const varName = block.getFieldValue('VAR') || 'otto';
  const wire = block.getFieldValue('WIRE') || 'Wire';
  const yl = block.getFieldValue('YL') || '0';
  const yr = block.getFieldValue('YR') || '1';
  const rl = block.getFieldValue('RL') || '2';
  const rr = block.getFieldValue('RR') || '3';
  const buzzer = block.getFieldValue('BUZZER') || '4';
  const loadCal = block.getFieldValue('LOAD_CAL') === 'true';
  
  // 添加库引用
  generator.addLibrary('Wire', '#include <Wire.h>');
  generator.addLibrary('PCA9685', '#include <PCA9685.h>');
  generator.addLibrary('Otto', '#include <Otto.h>');
  generator.addLibrary('EEPROM', '#include <EEPROM.h>');
  
  generator.addLibrary('ESP32Servo', '#include <ESP32Servo.h>');
  
  // 声明 PCA9685 对象
  generator.addObject('pca9685_' + varName, 'PCA9685 pca_' + varName + ';');
  
  // 声明 Otto 对象
  generator.addObject(varName, 'Otto ' + varName + ';');
  
  // Wire 初始化去重
  const wireBeginKey = `wire_${wire}_begin`;
  if (!generator.setupCodes_ || !generator.setupCodes_[wireBeginKey]) {
    generator.addSetupBegin(wireBeginKey, wire + '.begin();\n');
  }
  
  // PCA9685 初始化
  let setupCode = '// Initialize PCA9685\n';
  setupCode += 'pca_' + varName + '.setupSingleDevice(' + wire + ', 0x40);\n';
  setupCode += 'pca_' + varName + '.setToServoFrequency();\n';
  
  // Otto 初始化
  setupCode += varName + '.init(' + yl + ', ' + yr + ', ' + rl + ', ' + rr + ', ' + loadCal + ', ' + buzzer + ', &pca_' + varName + ');\n';
  
  return setupCode;
};

// Otto 回到休息位置
Arduino.forBlock['otto_home'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  return varName + '.home();\n';
};

// Otto 行走
Arduino.forBlock['otto_walk'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '4';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '1000';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.walk(' + steps + ', ' + t + ', ' + dir + ');\n';
};

// Otto 转向
Arduino.forBlock['otto_turn'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '4';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '2000';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.turn(' + steps + ', ' + t + ', ' + dir + ');\n';
};

// Otto 跳跃
Arduino.forBlock['otto_jump'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '2000';
  return varName + '.jump(' + steps + ', ' + t + ');\n';
};

// Otto 弯腰
Arduino.forBlock['otto_bend'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '1400';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.bend(' + steps + ', ' + t + ', ' + dir + ');\n';
};

// Otto 摇腿
Arduino.forBlock['otto_shake_leg'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '2000';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.shakeLeg(' + steps + ', ' + t + ', ' + dir + ');\n';
};

// Otto 上下运动
Arduino.forBlock['otto_updown'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '1000';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  return varName + '.updown(' + steps + ', ' + t + ', ' + h + ');\n';
};

// Otto 摇摆
Arduino.forBlock['otto_swing'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '1000';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  return varName + '.swing(' + steps + ', ' + t + ', ' + h + ');\n';
};

// Otto 足尖摇摆
Arduino.forBlock['otto_tiptoe_swing'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '900';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  return varName + '.tiptoeSwing(' + steps + ', ' + t + ', ' + h + ');\n';
};

// Otto 抖动
Arduino.forBlock['otto_jitter'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '500';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  return varName + '.jitter(' + steps + ', ' + t + ', ' + h + ');\n';
};

// Otto 上升转向
Arduino.forBlock['otto_ascending_turn'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '900';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  return varName + '.ascendingTurn(' + steps + ', ' + t + ', ' + h + ');\n';
};

// Otto 月球漫步
Arduino.forBlock['otto_moonwalker'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '900';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.moonwalker(' + steps + ', ' + t + ', ' + h + ', ' + dir + ');\n';
};

// Otto 混合步态
Arduino.forBlock['otto_crusaito'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '900';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.crusaito(' + steps + ', ' + t + ', ' + h + ', ' + dir + ');\n';
};

// Otto 拍打动作
Arduino.forBlock['otto_flapping'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const steps = generator.valueToCode(block, 'STEPS', generator.ORDER_ATOMIC) || '1';
  const t = generator.valueToCode(block, 'T', generator.ORDER_ATOMIC) || '1000';
  const h = generator.valueToCode(block, 'H', generator.ORDER_ATOMIC) || '20';
  const dir = block.getFieldValue('DIR') || '1';
  return varName + '.flapping(' + steps + ', ' + t + ', ' + h + ', ' + dir + ');\n';
};

// Otto 播放声音
Arduino.forBlock['otto_sing'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const song = block.getFieldValue('SONG') || '1';
  return varName + '.sing(' + song + ');\n';
};

// Otto 播放表情动作
Arduino.forBlock['otto_play_gesture'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const gesture = block.getFieldValue('GESTURE') || '1';
  return varName + '.playGesture(' + gesture + ');\n';
};

// Otto 单舵机控制
Arduino.forBlock['otto_move_single'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const servoNum = block.getFieldValue('SERVO_NUM') || '0';
  const position = generator.valueToCode(block, 'POSITION', generator.ORDER_ATOMIC) || '90';
  return varName + '._moveSingle(' + position + ', ' + servoNum + ');\n';
};

// Otto 四舵机同时控制
Arduino.forBlock['otto_move_all'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const ylPos = generator.valueToCode(block, 'YL_POS', generator.ORDER_ATOMIC) || '90';
  const yrPos = generator.valueToCode(block, 'YR_POS', generator.ORDER_ATOMIC) || '90';
  const rlPos = generator.valueToCode(block, 'RL_POS', generator.ORDER_ATOMIC) || '90';
  const rrPos = generator.valueToCode(block, 'RR_POS', generator.ORDER_ATOMIC) || '90';
  return varName + '._moveSingle(' + ylPos + ', 0);\n' + varName + '._moveSingle(' + yrPos + ', 1);\n' + varName + '._moveSingle(' + rlPos + ', 2);\n' + varName + '._moveSingle(' + rrPos + ', 3);\n';
};

// Otto 启用舵机速度限制
Arduino.forBlock['otto_enable_servo_limit'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const limit = generator.valueToCode(block, 'LIMIT', generator.ORDER_ATOMIC) || '240';
  return varName + '.enableServoLimit(' + limit + ');\n';
};

// Otto 禁用舵机速度限制
Arduino.forBlock['otto_disable_servo_limit'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  return varName + '.disableServoLimit();\n';
};

// Otto 设置舵机校准
Arduino.forBlock['otto_set_trims'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const ylTrim = generator.valueToCode(block, 'YL_TRIM', generator.ORDER_ATOMIC) || '0';
  const yrTrim = generator.valueToCode(block, 'YR_TRIM', generator.ORDER_ATOMIC) || '0';
  const rlTrim = generator.valueToCode(block, 'RL_TRIM', generator.ORDER_ATOMIC) || '0';
  const rrTrim = generator.valueToCode(block, 'RR_TRIM', generator.ORDER_ATOMIC) || '0';
  return varName + '.setTrims(' + ylTrim + ', ' + yrTrim + ', ' + rlTrim + ', ' + rrTrim + ');\n';
};

// Otto 保存校准数据
Arduino.forBlock['otto_save_trims'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  return varName + '.saveTrimsOnEEPROM();\n';
};

// Otto 初始化 LED 矩阵
Arduino.forBlock['otto_init_matrix'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const din = block.getFieldValue('DIN') || '5';
  const cs = block.getFieldValue('CS') || '6';
  const clk = block.getFieldValue('CLK') || '7';
  const rotate = block.getFieldValue('ROTATE') || '0';
  return varName + '.initMATRIX(' + din + ', ' + cs + ', ' + clk + ', ' + rotate + ');\n';
};

// Otto 设置矩阵亮度
Arduino.forBlock['otto_matrix_intensity'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const intensity = generator.valueToCode(block, 'INTENSITY', generator.ORDER_ATOMIC) || '8';
  return varName + '.matrixIntensity(' + intensity + ');\n';
};

// Otto 显示表情
Arduino.forBlock['otto_put_mouth'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const mouth = block.getFieldValue('MOUTH') || '0';
  return varName + '.putMouth(' + mouth + ', true);\n';
};

// Otto 清除矩阵显示
Arduino.forBlock['otto_clear_mouth'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  return varName + '.clearMouth();\n';
};

// Otto 显示文字
Arduino.forBlock['otto_write_text'] = function(block, generator) {
  const varField = block.getField('VAR');
  const varName = varField ? varField.getText() : 'otto';
  const text = generator.valueToCode(block, 'TEXT', generator.ORDER_ATOMIC) || '"HELLO"';
  const speed = generator.valueToCode(block, 'SPEED', generator.ORDER_ATOMIC) || '50';
  return varName + '.writeText(' + text + ', ' + speed + ');\n';
};