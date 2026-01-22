// JavaScript Code Generators for Custom Blocks

function initCustomGenerators() {
    // Generator for Set Temperature block
    Blockly.JavaScript['set_temperature'] = function(block) {
        const temperature = Blockly.JavaScript.valueToCode(
            block, 'TEMPERATURE', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('VALUE');
        return `setTemperature(${temperature});\n`;
    };

    // Generator for Control Light block
    Blockly.JavaScript['control_light'] = function(block) {
        const room = block.getFieldValue('ROOM');
        const state = block.getFieldValue('STATE');
        const brightness = Blockly.JavaScript.valueToCode(
            block, 'BRIGHTNESS', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('VALUE');
        return `controlLight('${room}', '${state}', ${brightness});\n`;
    };

    // Generator for Schedule Action block
    Blockly.JavaScript['schedule_action'] = function(block) {
        const hour = Blockly.JavaScript.valueToCode(
            block, 'HOUR', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('HOUR_VALUE');
        const minute = Blockly.JavaScript.valueToCode(
            block, 'MINUTE', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('MINUTE_VALUE');
        const actions = Blockly.JavaScript.statementToCode(block, 'ACTIONS');
        return `scheduleAction(${hour}, ${minute}, function() {\n${actions}});\n`;
    };

    // Generator for Check Condition block
    Blockly.JavaScript['check_condition'] = function(block) {
        const conditionType = block.getFieldValue('CONDITION_TYPE');
        const operator = block.getFieldValue('OPERATOR');
        const value1 = Blockly.JavaScript.valueToCode(
            block, 'VALUE1', Blockly.JavaScript.ORDER_RELATIONAL) || '0';
        const value2 = Blockly.JavaScript.valueToCode(
            block, 'VALUE2', Blockly.JavaScript.ORDER_RELATIONAL) || '0';
        
        let condition = '';
        const operatorMap = {
            'GREATER': '>',
            'LESS': '<',
            'EQUAL': '==',
            'GREATER_EQUAL': '>=',
            'LESS_EQUAL': '<='
        };
        const op = operatorMap[operator] || '==';

        if (conditionType === 'TEMPERATURE') {
            condition = `getTemperature() ${op} ${value2}`;
        } else if (conditionType === 'TIME') {
            condition = `getCurrentTime('HOUR') ${op} ${value2}`;
        } else if (conditionType === 'LIGHT_ON') {
            condition = `isLightOn('${value1}') ${op} true`;
        } else if (conditionType === 'ENERGY') {
            condition = `getEnergyUsage() ${op} ${value2}`;
        } else {
            condition = `${value1} ${op} ${value2}`;
        }

        const thenBranch = Blockly.JavaScript.statementToCode(block, 'THEN');
        const elseBranch = Blockly.JavaScript.statementToCode(block, 'ELSE');
        
        return `if (${condition}) {\n${thenBranch}} else {\n${elseBranch}}\n`;
    };

    // Generator for Send Notification block
    Blockly.JavaScript['send_notification'] = function(block) {
        const message = Blockly.JavaScript.valueToCode(
            block, 'MESSAGE', Blockly.JavaScript.ORDER_ATOMIC) || 
            `'${block.getFieldValue('TEXT')}'`;
        const priority = block.getFieldValue('PRIORITY');
        return `sendNotification(${message}, '${priority}');\n`;
    };

    // Generator for Calculate Energy block
    Blockly.JavaScript['calculate_energy'] = function(block) {
        const deviceType = block.getFieldValue('DEVICE_TYPE');
        const hours = Blockly.JavaScript.valueToCode(
            block, 'HOURS', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('VALUE');
        return `calculateEnergy('${deviceType}', ${hours});\n`;
    };

    // Generator for Wait/Delay block
    Blockly.JavaScript['wait_delay'] = function(block) {
        const duration = Blockly.JavaScript.valueToCode(
            block, 'DURATION', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('VALUE');
        const unit = block.getFieldValue('UNIT');
        const milliseconds = unit === 'MINUTES' ? 
            `(${duration} * 60 * 1000)` : 
            `(${duration} * 1000)`;
        return `await delay(${milliseconds});\n`;
    };

    // Generator for Repeat Actions block
    Blockly.JavaScript['repeat_actions'] = function(block) {
        const times = Blockly.JavaScript.valueToCode(
            block, 'TIMES', Blockly.JavaScript.ORDER_ATOMIC) || 
            block.getFieldValue('VALUE');
        const doBlock = Blockly.JavaScript.statementToCode(block, 'DO');
        return `for (let i = 0; i < ${times}; i++) {\n${doBlock}}\n`;
    };

    // Generator for Get Current Time block
    Blockly.JavaScript['get_current_time'] = function(block) {
        const type = block.getFieldValue('TYPE');
        if (type === 'FULL') {
            return [`getCurrentTime('FULL')`, Blockly.JavaScript.ORDER_FUNCTION_CALL];
        }
        return [`getCurrentTime('${type}')`, Blockly.JavaScript.ORDER_FUNCTION_CALL];
    };

    // Generator for Get Temperature block
    Blockly.JavaScript['get_temperature'] = function(block) {
        return [`getTemperature()`, Blockly.JavaScript.ORDER_FUNCTION_CALL];
    };
}

// Initialize generators when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomGenerators);
} else {
    initCustomGenerators();
}
