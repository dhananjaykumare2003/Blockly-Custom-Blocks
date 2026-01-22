# Test Examples for Blockly Custom Blocks Demo

This document provides step-by-step examples to test all features of the Smart Home Automation Builder.

## Example 1: Basic Temperature Control

**Goal**: Set temperature and check if it's too high

**Steps**:
1. Drag "Set Temperature" block from "🏠 Smart Home" category
2. Set temperature to 22
3. Drag "Check Condition" block from "🔀 Logic" category
4. Set condition to "Temperature"
5. Set operator to ">"
6. Connect a "Math Number" block (value: 25) to the second value input
7. In the "then" section, drag another "Set Temperature" block and set to 22
8. In the "then" section, add "Send Notification" block with message "Temperature too high!" and priority "HIGH"

**Expected Result**: 
- Temperature set to 22°C
- If temperature > 25, it resets to 22°C and sends a high-priority notification

**Test**: Click "Generate Code" then "Run Code"

---

## Example 2: Scheduled Evening Routine

**Goal**: Schedule lights to turn on at 6 PM with notification

**Steps**:
1. Drag "Schedule Action" block from "🏠 Smart Home" category
2. Set hour to 18 (6 PM)
3. Set minute to 0
4. Inside the "do" section:
   - Drag "Control Light" block
   - Select "Living Room"
   - Set to "ON"
   - Set brightness to 80%
   - Add "Send Notification" block: "Evening lights activated" (Medium priority)

**Expected Result**:
- Action scheduled for 18:00
- After running, you'll see the scheduled action message
- After 500ms delay, the lights turn on and notification is sent

**Test**: Click "Generate Code" then "Run Code"

---

## Example 3: Energy Monitoring with Alerts

**Goal**: Calculate energy usage and alert if consumption is high

**Steps**:
1. Drag "Calculate Energy" block
2. Select "All Devices"
3. Set duration to 2 hours
4. Drag "Check Condition" block
5. Set condition to "Energy usage"
6. Set operator to ">"
7. Connect a "Math Number" block (value: 2.0) to second value
8. In "then" section:
   - Add "Send Notification": "High energy consumption detected!" (HIGH priority)
9. In "else" section:
   - Add "Send Notification": "Energy usage is normal" (LOW priority)

**Expected Result**:
- Energy calculation for all devices over 2 hours
- If usage > 2.0 kWh, sends high-priority alert
- Otherwise, sends low-priority normal message

**Test**: Click "Generate Code" then "Run Code"

---

## Example 4: Multi-Room Lighting Control

**Goal**: Turn on lights in multiple rooms with different brightness

**Steps**:
1. Drag "Control Light" block
   - Room: "Living Room"
   - State: "ON"
   - Brightness: 100%
2. Drag another "Control Light" block
   - Room: "Bedroom"
   - State: "ON"
   - Brightness: 50%
3. Drag another "Control Light" block
   - Room: "Kitchen"
   - State: "ON"
   - Brightness: 75%

**Expected Result**:
- Three separate light control messages
- Each room shows its specific state and brightness

**Test**: Click "Generate Code" then "Run Code"

---

## Example 5: Time-Based Conditional Logic

**Goal**: Check current time and perform different actions

**Steps**:
1. Drag "Check Condition" block
2. Set condition to "Time is"
3. Set operator to ">="
4. Connect "Get Current Time" block (type: "Hour") to first value
5. Connect "Math Number" block (value: 18) to second value
6. In "then" section:
   - "Control Light" (Living Room, ON, 90%)
   - "Send Notification": "Evening mode activated" (Medium)
7. In "else" section:
   - "Control Light" (Living Room, OFF, 0%)
   - "Send Notification": "Daytime mode" (Low)

**Expected Result**:
- Checks if current hour >= 18 (6 PM)
- If true: turns on lights and sends evening notification
- If false: turns off lights and sends daytime notification

**Test**: Click "Generate Code" then "Run Code"

---

## Example 6: Repeat Actions with Delay

**Goal**: Repeat an action multiple times with delays

**Steps**:
1. Drag "Repeat Actions" block
2. Set repeat count to 3
3. Inside the "do" section:
   - "Send Notification": "Action #" (use text join to add loop counter)
   - "Wait" block: 1 second
   - "Control Light" (Living Room, ON, then OFF to create blink effect)

**Note**: For this example, you'll need to manually create the loop counter in the notification message.

**Simplified Version**:
1. Drag "Repeat Actions" block (3 times)
2. Inside:
   - "Send Notification": "Blinking light" (Low priority)
   - "Wait": 1 second
   - "Control Light": Living Room, ON, 100%
   - "Wait": 0.5 seconds
   - "Control Light": Living Room, OFF, 0%

**Expected Result**:
- Repeats the sequence 3 times
- Each iteration shows notification, waits, turns light on, waits, turns light off

**Test**: Click "Generate Code" then "Run Code"

---

## Example 7: Complex Workflow - Morning Routine

**Goal**: Create a complete morning automation routine

**Steps**:
1. "Schedule Action" at 7:00
2. Inside scheduled action:
   - "Set Temperature" to 22°C
   - "Control Light" (Bedroom, ON, 80%)
   - "Wait" 2 seconds
   - "Control Light" (Kitchen, ON, 100%)
   - "Send Notification": "Good morning! Home is ready" (Medium)
   - "Calculate Energy" for "Lights" for 1 hour

**Expected Result**:
- Complete morning routine scheduled
- All actions execute in sequence
- Energy calculation for morning lighting

**Test**: Click "Generate Code" then "Run Code"

---

## Example 8: Temperature Monitoring System

**Goal**: Monitor temperature and take actions based on readings

**Steps**:
1. "Get Temperature" block (connect to display or use in condition)
2. "Check Condition":
   - Condition: "Temperature"
   - Operator: ">"
   - Value: 24
   - Then: 
     * "Set Temperature" to 22
     * "Send Notification": "Cooling activated" (High)
   - Else:
     * "Check Condition" (nested):
       * Condition: "Temperature"
       * Operator: "<"
       * Value: 20
       * Then:
         - "Set Temperature" to 22
         - "Send Notification": "Heating activated" (High)

**Expected Result**:
- Gets current temperature
- If > 24°C: cools down and notifies
- If < 20°C: heats up and notifies
- Otherwise: no action

**Test**: Click "Generate Code" then "Run Code"

---

## Example 9: Energy Efficiency Check

**Goal**: Calculate energy for different device types and compare

**Steps**:
1. "Calculate Energy" (Lights, 2 hours)
2. "Calculate Energy" (Thermostat, 2 hours)
3. "Calculate Energy" (Appliances, 2 hours)
4. "Calculate Energy" (All Devices, 2 hours)
5. "Send Notification": "Energy audit complete" (Medium)

**Expected Result**:
- Four separate energy calculations
- Shows consumption for each device type
- Final notification confirms completion

**Test**: Click "Generate Code" then "Run Code"

---

## Example 10: Notification Priority Levels

**Goal**: Test all notification priority levels

**Steps**:
1. "Send Notification": "Low priority test" (LOW)
2. "Send Notification": "Medium priority test" (MEDIUM)
3. "Send Notification": "High priority alert!" (HIGH)
4. "Send Notification": "Another high priority" (HIGH)

**Expected Result**:
- Four notifications with different priorities
- High priority notifications appear with red border (error style)
- Medium and Low appear with green border (success style)

**Test**: Click "Generate Code" then "Run Code"

---

## Testing Checklist

Use this checklist to verify all features work:

- [ ] **Block Creation**: All 10 custom blocks appear in toolbox
- [ ] **Block Connections**: Blocks connect properly (statements and values)
- [ ] **Code Generation**: "Generate Code" button produces valid JavaScript
- [ ] **Code Execution**: "Run Code" executes without errors
- [ ] **Results Display**: Results appear in the results panel
- [ ] **Error Handling**: Invalid code shows error messages
- [ ] **Clear Workspace**: "Clear Workspace" removes all blocks
- [ ] **Responsive Design**: Works on different screen sizes
- [ ] **Temperature Control**: Set Temperature block works
- [ ] **Light Control**: Control Light block works for all rooms
- [ ] **Scheduling**: Schedule Action block executes
- [ ] **Conditionals**: Check Condition block evaluates correctly
- [ ] **Notifications**: Send Notification works with all priorities
- [ ] **Energy Calculation**: Calculate Energy works for all device types
- [ ] **Delays**: Wait/Delay block works
- [ ] **Loops**: Repeat Actions block iterates correctly
- [ ] **Sensors**: Get Current Time and Get Temperature return values

---

## Quick Test Workflow

**Fastest way to test everything**:

1. Drag one block from each category
2. Connect them in a simple sequence
3. Click "Generate Code" - verify code appears
4. Click "Run Code" - verify results appear
5. Click "Clear Workspace" - verify workspace clears
6. Try dragging blocks to different positions
7. Try connecting incompatible blocks (should not connect)
8. Resize browser window - verify responsive design

---

## Troubleshooting

**If code doesn't generate**:
- Check browser console for errors
- Ensure all blocks are properly connected
- Verify Blockly library loaded correctly

**If code doesn't execute**:
- Check the generated code in the preview
- Look for syntax errors
- Check browser console for runtime errors

**If results don't appear**:
- Check if blocks actually call functions (some blocks just set values)
- Try adding "Send Notification" blocks to see output
- Verify the results panel is visible

**If blocks don't connect**:
- Check block types (statement vs value blocks)
- Ensure compatible connection types
- Some blocks require specific input types

---

## Advanced Testing

### Test Nested Conditions
Create multiple nested "Check Condition" blocks to test complex logic.

### Test Long Workflows
Create a workflow with 10+ blocks to test performance.

### Test Invalid Inputs
Try connecting incompatible blocks to test validation.

### Test Empty Workspace
Try generating/running code with no blocks (should show appropriate message).

---

Happy Testing! 🎉
