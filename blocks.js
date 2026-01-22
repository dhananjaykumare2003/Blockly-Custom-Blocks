// Custom Blockly Blocks for Smart Home Automation

// Initialize custom blocks after Blockly is loaded
function initCustomBlocks() {
    // Block 1: Set Temperature
    Blockly.Blocks['set_temperature'] = {
        init: function() {
            this.appendValueInput('TEMPERATURE')
                .setCheck('Number')
                .appendField('Set Temperature to')
                .appendField(new Blockly.FieldNumber(22, 10, 30), 'VALUE')
                .appendField('°C');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(200);
            this.setTooltip('Set the thermostat temperature');
            this.setHelpUrl('');
        }
    };

    // Block 2: Control Light
    Blockly.Blocks['control_light'] = {
        init: function() {
            this.appendDummyInput()
                .appendField('Control Light')
                .appendField(new Blockly.FieldDropdown([
                    ['Living Room', 'LIVING_ROOM'],
                    ['Bedroom', 'BEDROOM'],
                    ['Kitchen', 'KITCHEN'],
                    ['Bathroom', 'BATHROOM']
                ]), 'ROOM');
            this.appendDummyInput()
                .appendField('Turn')
                .appendField(new Blockly.FieldDropdown([
                    ['ON', 'ON'],
                    ['OFF', 'OFF']
                ]), 'STATE');
            this.appendValueInput('BRIGHTNESS')
                .setCheck('Number')
                .appendField('Brightness')
                .appendField(new Blockly.FieldNumber(100, 0, 100), 'VALUE')
                .appendField('%');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(65);
            this.setTooltip('Control lights in a room');
            this.setHelpUrl('');
        }
    };

    // Block 3: Schedule Action
    Blockly.Blocks['schedule_action'] = {
        init: function() {
            this.appendValueInput('HOUR')
                .setCheck('Number')
                .appendField('Schedule at')
                .appendField(new Blockly.FieldNumber(12, 0, 23), 'HOUR_VALUE')
                .appendField(':');
            this.appendValueInput('MINUTE')
                .setCheck('Number')
                .appendField(new Blockly.FieldNumber(0, 0, 59), 'MINUTE_VALUE');
            this.appendStatementInput('ACTIONS')
                .appendField('do');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(160);
            this.setTooltip('Schedule actions at a specific time');
            this.setHelpUrl('');
        }
    };

    // Block 4: Check Condition
    Blockly.Blocks['check_condition'] = {
        init: function() {
            this.appendDummyInput()
                .appendField('If')
                .appendField(new Blockly.FieldDropdown([
                    ['Temperature', 'TEMPERATURE'],
                    ['Time is', 'TIME'],
                    ['Light is on', 'LIGHT_ON'],
                    ['Energy usage', 'ENERGY']
                ]), 'CONDITION_TYPE');
            this.appendValueInput('VALUE1')
                .setCheck(['Number', 'String'])
                .appendField(new Blockly.FieldDropdown([
                    ['>', 'GREATER'],
                    ['<', 'LESS'],
                    ['==', 'EQUAL'],
                    ['>=', 'GREATER_EQUAL'],
                    ['<=', 'LESS_EQUAL']
                ]), 'OPERATOR');
            this.appendValueInput('VALUE2')
                .setCheck(['Number', 'String']);
            this.appendStatementInput('THEN')
                .appendField('then');
            this.appendStatementInput('ELSE')
                .appendField('else');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(210);
            this.setTooltip('Check a condition and execute different actions');
            this.setHelpUrl('');
        }
    };

    // Block 5: Send Notification
    Blockly.Blocks['send_notification'] = {
        init: function() {
            this.appendValueInput('MESSAGE')
                .setCheck('String')
                .appendField('Send Notification')
                .appendField(new Blockly.FieldTextInput('Alert!'), 'TEXT');
            this.appendDummyInput()
                .appendField('Priority')
                .appendField(new Blockly.FieldDropdown([
                    ['Low', 'LOW'],
                    ['Medium', 'MEDIUM'],
                    ['High', 'HIGH']
                ]), 'PRIORITY');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(290);
            this.setTooltip('Send a notification alert');
            this.setHelpUrl('');
        }
    };

    // Block 6: Calculate Energy
    Blockly.Blocks['calculate_energy'] = {
        init: function() {
            this.appendDummyInput()
                .appendField('Calculate Energy Usage for')
                .appendField(new Blockly.FieldDropdown([
                    ['All Devices', 'ALL'],
                    ['Lights', 'LIGHTS'],
                    ['Thermostat', 'THERMOSTAT'],
                    ['Appliances', 'APPLIANCES']
                ]), 'DEVICE_TYPE');
            this.appendValueInput('HOURS')
                .setCheck('Number')
                .appendField('Duration')
                .appendField(new Blockly.FieldNumber(1, 0.1, 24), 'VALUE')
                .appendField('hours');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(330);
            this.setTooltip('Calculate energy consumption');
            this.setHelpUrl('');
        }
    };

    // Block 7: Wait/Delay
    Blockly.Blocks['wait_delay'] = {
        init: function() {
            this.appendValueInput('DURATION')
                .setCheck('Number')
                .appendField('Wait')
                .appendField(new Blockly.FieldNumber(1, 0.1, 60), 'VALUE');
            this.appendDummyInput()
                .appendField(new Blockly.FieldDropdown([
                    ['seconds', 'SECONDS'],
                    ['minutes', 'MINUTES']
                ]), 'UNIT');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(120);
            this.setTooltip('Wait for a specified duration');
            this.setHelpUrl('');
        }
    };

    // Block 8: Repeat Actions
    Blockly.Blocks['repeat_actions'] = {
        init: function() {
            this.appendValueInput('TIMES')
                .setCheck('Number')
                .appendField('Repeat')
                .appendField(new Blockly.FieldNumber(3, 1, 100), 'VALUE')
                .appendField('times');
            this.appendStatementInput('DO')
                .appendField('do');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(20);
            this.setTooltip('Repeat actions multiple times');
            this.setHelpUrl('');
        }
    };

    // Block 9: Get Current Time
    Blockly.Blocks['get_current_time'] = {
        init: function() {
            this.appendDummyInput()
                .appendField('Current Time')
                .appendField(new Blockly.FieldDropdown([
                    ['Hour', 'HOUR'],
                    ['Minute', 'MINUTE'],
                    ['Full Time', 'FULL']
                ]), 'TYPE');
            this.setOutput(true, 'Number');
            this.setColour(230);
            this.setTooltip('Get the current time');
            this.setHelpUrl('');
        }
    };

    // Block 10: Get Temperature
    Blockly.Blocks['get_temperature'] = {
        init: function() {
            this.appendDummyInput()
                .appendField('Current Temperature');
            this.setOutput(true, 'Number');
            this.setColour(200);
            this.setTooltip('Get the current room temperature');
            this.setHelpUrl('');
        }
    };
}

// Initialize blocks when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustomBlocks);
} else {
    initCustomBlocks();
}
