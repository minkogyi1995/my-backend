const express = require('express');
const app = express();

// Render အတွက် Port ကို Dynamic ပေးထားခြင်း
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('ဟလို... ကျွန်တော့်ရဲ့ ပထမဆုံး Backend ဆာဗာ အလုပ်လုပ်နေပါပြီ!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});