# Otto机器人(PCA9685)

基于PCA9685舵机驱动板的Otto双足机器人控制库，支持行走、转向、跳舞等多种动作，以及声音播放和LED矩阵表情显示。

## Library Info
- **Name**: @aily-project/lib-otto-pca9685
- **Version**: 1.0.0

## Block Definitions

### 初始化

| Block Type | Connection | Parameters (args0 order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `otto_init` | Statement | VAR(field_input), WIRE(dropdown), YL(dropdown), YR(dropdown), RL(dropdown), RR(dropdown), BUZZER(dropdown), LOAD_CAL(dropdown) | `otto_init("otto", Wire, 0, 1, 2, 3, 4, false)` | Otto otto; otto.init(0,1,2,3,false,4,&pca); |
| `otto_init_matrix` | Statement | VAR(field_variable), DIN(dropdown), CS(dropdown), CLK(dropdown), ROTATE(dropdown) | `otto_init_matrix($otto, 5, 6, 7, 0)` | otto.initMATRIX(5,6,7,0); |

### 基本动作

| Block Type | Connection | Parameters (args0 order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `otto_home` | Statement | VAR(field_variable) | `otto_home($otto)` | otto.home(); |
| `otto_walk` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), DIR(dropdown) | `otto_walk($otto, math_number(4), math_number(1000), 1)` | otto.walk(4,1000,1); |
| `otto_turn` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), DIR(dropdown) | `otto_turn($otto, math_number(4), math_number(2000), 1)` | otto.turn(4,2000,1); |
| `otto_jump` | Statement | VAR(field_variable), STEPS(input_value), T(input_value) | `otto_jump($otto, math_number(1), math_number(2000))` | otto.jump(1,2000); |
| `otto_bend` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), DIR(dropdown) | `otto_bend($otto, math_number(1), math_number(1400), 1)` | otto.bend(1,1400,1); |
| `otto_shake_leg` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), DIR(dropdown) | `otto_shake_leg($otto, math_number(1), math_number(2000), 1)` | otto.shakeLeg(1,2000,1); |

### 特殊动作

| Block Type | Connection | Parameters (args0 order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `otto_updown` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value) | `otto_updown($otto, math_number(1), math_number(1000), math_number(20))` | otto.updown(1,1000,20); |
| `otto_swing` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value) | `otto_swing($otto, math_number(1), math_number(1000), math_number(20))` | otto.swing(1,1000,20); |
| `otto_tiptoe_swing` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value) | `otto_tiptoe_swing($otto, math_number(1), math_number(900), math_number(20))` | otto.tiptoeSwing(1,900,20); |
| `otto_jitter` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value) | `otto_jitter($otto, math_number(1), math_number(500), math_number(20))` | otto.jitter(1,500,20); |
| `otto_ascending_turn` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value) | `otto_ascending_turn($otto, math_number(1), math_number(900), math_number(20))` | otto.ascendingTurn(1,900,20); |
| `otto_moonwalker` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value), DIR(dropdown) | `otto_moonwalker($otto, math_number(1), math_number(900), math_number(20), 1)` | otto.moonwalker(1,900,20,1); |
| `otto_crusaito` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value), DIR(dropdown) | `otto_crusaito($otto, math_number(1), math_number(900), math_number(20), 1)` | otto.crusaito(1,900,20,1); |
| `otto_flapping` | Statement | VAR(field_variable), STEPS(input_value), T(input_value), H(input_value), DIR(dropdown) | `otto_flapping($otto, math_number(1), math_number(1000), math_number(20), 1)` | otto.flapping(1,1000,20,1); |

### 声音与表情

| Block Type | Connection | Parameters (args0 order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `otto_sing` | Statement | VAR(field_variable), SONG(dropdown) | `otto_sing($otto, 12)` | otto.sing(12); |
| `otto_play_gesture` | Statement | VAR(field_variable), GESTURE(dropdown) | `otto_play_gesture($otto, 1)` | otto.playGesture(1); |

### 舵机控制

| Block Type | Connection | Parameters (args0 order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `otto_move_single` | Statement | VAR(field_variable), SERVO_NUM(dropdown), POSITION(input_value) | `otto_move_single($otto, 0, math_number(90))` | otto._moveSingle(90,0); |
| `otto_move_all` | Statement | VAR(field_variable), YL_POS(input_value), YR_POS(input_value), RL_POS(input_value), RR_POS(input_value) | `otto_move_all($otto, math_number(90), math_number(90), math_number(90), math_number(90))` | otto._moveSingle(90,0);otto._moveSingle(90,1);otto._moveSingle(90,2);otto._moveSingle(90,3); |
| `otto_enable_servo_limit` | Statement | VAR(field_variable), LIMIT(input_value) | `otto_enable_servo_limit($otto, math_number(240))` | otto.enableServoLimit(240); |
| `otto_disable_servo_limit` | Statement | VAR(field_variable) | `otto_disable_servo_limit($otto)` | otto.disableServoLimit(); |
| `otto_set_trims` | Statement | VAR(field_variable), YL_TRIM(input_value), YR_TRIM(input_value), RL_TRIM(input_value), RR_TRIM(input_value) | `otto_set_trims($otto, math_number(0), math_number(0), math_number(0), math_number(0))` | otto.setTrims(0,0,0,0); |
| `otto_save_trims` | Statement | VAR(field_variable) | `otto_save_trims($otto)` | otto.saveTrimsOnEEPROM(); |

### LED矩阵

| Block Type | Connection | Parameters (args0 order) | ABS Format | Generated Code |
|------------|------------|--------------------------|------------|----------------|
| `otto_matrix_intensity` | Statement | VAR(field_variable), INTENSITY(input_value) | `otto_matrix_intensity($otto, math_number(8))` | otto.matrixIntensity(8); |
| `otto_put_mouth` | Statement | VAR(field_variable), MOUTH(dropdown) | `otto_put_mouth($otto, 0)` | otto.putMouth(0, true); |
| `otto_clear_mouth` | Statement | VAR(field_variable) | `otto_clear_mouth($otto)` | otto.clearMouth(); |
| `otto_write_text` | Statement | VAR(field_variable), TEXT(input_value), SPEED(input_value) | `otto_write_text($otto, text("HELLO"), math_number(50))` | otto.writeText("HELLO",50); |

## Parameter Options

### DIR (方向)
| Value | Description |
|-------|-------------|
| `1` | 前进/左转/向左 |
| `-1` | 后退/右转/向右 |

### SONG (声音)
| Value | Description |
|-------|-------------|
| `1` | 连接提示 |
| `2` | 断开提示 |
| `3` | 按钮按下 |
| `12` | 快乐 |
| `13` | 超级快乐 |
| `15` | 悲伤 |

### GESTURE (表情动作)
| Value | Description |
|-------|-------------|
| `1` | 快乐 |
| `2` | 超级快乐 |
| `3` | 悲伤 |
| `7` | 爱心 |
| `12` | 胜利 |
| `13` | 失败 |

### SERVO_NUM (舵机编号)
| Value | Description |
|-------|-------------|
| `0` | 左腿(YL) |
| `1` | 右腿(YR) |
| `2` | 左脚(RL) |
| `3` | 右脚(RR) |

### MOUTH (表情)
| Value | Description |
|-------|-------------|
| `0` | 微笑 |
| `1` | 张嘴笑 |
| `6` | 爱心 |
| `11` | 生气 |

## ABS Examples

### 基本行走

```abs
arduino_setup()
    otto_init("otto", Wire, 0, 1, 2, 3, 4, false)

arduino_loop()
    otto_walk($otto, math_number(4), math_number(1000), 1)
    otto_home($otto)
    otto_turn($otto, math_number(4), math_number(2000), 1)
    otto_home($otto)
```

### 表情动作

```abs
arduino_setup()
    otto_init("otto", Wire, 0, 1, 2, 3, 4, false)

arduino_loop()
    otto_play_gesture($otto, 1)
    time_delay(math_number(2000))
    otto_play_gesture($otto, 7)
    time_delay(math_number(2000))
```

## Notes

1. **初始化**: `otto_init` 必须在 `arduino_setup()` 中调用，会自动初始化 PCA9685 和 I2C 总线
2. **变量引用**: `otto_init("varName", ...)` 创建变量 `$varName`；后续块使用 `variables_get($varName)` 或简写 `$varName` 引用
3. **动作阻塞性**: 所有动作块都是阻塞式的，动作完成后才会继续执行下一行
4. **PCA9685 地址**: 默认使用 0x40，如需修改请编辑源码
5. **舵机通道**: PCA9685 有 0-15 共 16 个通道，Otto 使用其中 4 个
