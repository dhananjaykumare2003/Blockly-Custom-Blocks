# Quick Start Guide - Test in 5 Minutes

## 🚀 Fastest Way to Test All Features

### Step 1: Open the Application
1. Open `index.html` in your web browser (Chrome recommended)
2. You should see the Blockly workspace on the left and control panel on the right

### Step 2: Test Basic Block (30 seconds)
1. **Drag** "Set Temperature" block from "🏠 Smart Home" category
2. Set temperature to **24**
3. Click **"Generate Code"** - you should see JavaScript code
4. Click **"Run Code"** - you should see: "🌡️ Temperature set to 24°C"

✅ **Feature Tested**: Block dragging, code generation, code execution

---

### Step 3: Test Light Control (30 seconds)
1. **Drag** "Control Light" block
2. Select **"Living Room"**, set to **"ON"**, brightness **100%**
3. Click **"Generate Code"** then **"Run Code"**
4. You should see: "💡 Living Room light turned ON at 100% brightness"

✅ **Feature Tested**: Dropdown selections, multiple parameters

---

### Step 4: Test Notifications (30 seconds)
1. **Drag** "Send Notification" block
2. Type message: **"Test notification"**
3. Select priority: **"HIGH"**
4. Click **"Generate Code"** then **"Run Code"**
5. You should see: "🚨 [HIGH] Test notification" with red border

✅ **Feature Tested**: Text input, priority levels, visual feedback

---

### Step 5: Test Conditional Logic (1 minute)
1. **Drag** "Check Condition" block
2. Set condition to **"Temperature"**
3. Set operator to **">"**
4. Connect a **"Math Number"** block (value: **25**) to the second input
5. In **"then"** section: drag **"Send Notification"** ("Too hot!", HIGH)
6. In **"else"** section: drag **"Send Notification"** ("Temperature OK", LOW)
7. Click **"Generate Code"** then **"Run Code"**

✅ **Feature Tested**: Conditionals, block connections, nested blocks

---

### Step 6: Test Scheduling (1 minute)
1. **Drag** "Schedule Action" block
2. Set hour to **18** (6 PM), minute to **0**
3. Inside **"do"** section:
   - Drag **"Control Light"** (Living Room, ON, 80%)
   - Drag **"Send Notification"** ("Evening routine", MEDIUM)
4. Click **"Generate Code"** then **"Run Code"**
5. You should see scheduled action message, then after 500ms the actions execute

✅ **Feature Tested**: Scheduling, nested statements, async execution

---

### Step 7: Test Energy Calculation (30 seconds)
1. **Drag** "Calculate Energy" block
2. Select **"All Devices"**, duration **2 hours**
3. Click **"Generate Code"** then **"Run Code"**
4. You should see energy usage calculation with cost

✅ **Feature Tested**: Energy calculation, device types

---

### Step 8: Test Loops (1 minute)
1. **Drag** "Repeat Actions" block
2. Set to repeat **3 times**
3. Inside **"do"** section:
   - **"Send Notification"** ("Iteration", LOW)
   - **"Wait"** 0.5 seconds
4. Click **"Generate Code"** then **"Run Code"**
5. You should see 3 notifications appear

✅ **Feature Tested**: Loops, delays, iteration

---

### Step 9: Test Clear Function (10 seconds)
1. Click **"Clear Workspace"** button
2. Confirm the dialog
3. Workspace should be empty
4. Code preview should show "// No blocks in workspace"

✅ **Feature Tested**: Clear/reset functionality

---

### Step 10: Test Responsive Design (30 seconds)
1. Resize your browser window to mobile size (or use browser dev tools)
2. Layout should adapt - workspace and panel stack vertically
3. All buttons should still be accessible
4. Blocks should still be draggable

✅ **Feature Tested**: Responsive design

---

## ✅ Complete Test Checklist

After completing all steps above, you've tested:

- [x] Block dragging and placement
- [x] Code generation
- [x] Code execution
- [x] Results display
- [x] Temperature control
- [x] Light control (multiple rooms)
- [x] Notifications (all priority levels)
- [x] Conditional logic
- [x] Scheduling
- [x] Energy calculation
- [x] Loops and delays
- [x] Clear workspace
- [x] Responsive design
- [x] Error handling (if any errors occurred)

---

## 🎯 Advanced Test (Optional)

Try creating this complex workflow:

**"Smart Morning Routine"**
1. Schedule at 7:00
2. Set Temperature to 22°C
3. Control Light (Bedroom, ON, 80%)
4. Wait 2 seconds
5. Control Light (Kitchen, ON, 100%)
6. Calculate Energy (Lights, 1 hour)
7. If Energy > 1.0 then Send Notification "High morning usage" (HIGH)
8. Else Send Notification "Normal usage" (LOW)

This tests: Scheduling, Temperature, Multiple Lights, Delays, Energy Calculation, Conditionals, and Notifications all together!

---

## 🐛 If Something Doesn't Work

1. **Check browser console** (F12) for errors
2. **Verify Blockly loaded**: You should see blocks in the toolbox
3. **Check code preview**: Generated code should be valid JavaScript
4. **Try simpler blocks first**: Start with single blocks before complex workflows
5. **Refresh the page**: Sometimes a refresh fixes loading issues

---

## 📚 More Examples

For detailed examples with expected outputs, see **[EXAMPLES.md](EXAMPLES.md)**

---

**Total Testing Time**: ~5-7 minutes for all basic features! 🎉
