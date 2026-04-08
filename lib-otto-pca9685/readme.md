# Otto机器人(PCA9685)

基于PCA9685舵机驱动板的Otto双足机器人控制库，支持行走、转向、跳舞等多种动作，以及声音播放和LED矩阵表情显示。

## Library Info

| Field | Value |
|-------|-------|
| Package | @aily-project/lib-otto-pca9685 |
| Version | 1.0.0 |
| Author | OttoDIY |
| Source | https://github.com/OttoDIY/OttoDIYLib |
| License | GPL-3.0 |

## Supported Boards

ESP32 系列（需要 I2C 接口连接 PCA9685 舵机驱动板）

## Description

Otto 是一款开源双足步行机器人。本库通过 PCA9685 I2C 舵机驱动板控制 4 个舵机（左腿、右腿、左脚、右脚），支持行走、转向、跳跃、摇摆等 14 种动作，13 种表情动作，19 种预设声音，以及 LED 矩阵表情显示。

## Quick Start

1. 将 PCA9685 通过 I2C 连接到 ESP32（SDA=21, SCL=22）
2. 将 4 个舵机连接到 PCA9685 的通道 0-3
3. 使用 `otto_init` 块初始化，然后在 loop 中调用动作块
