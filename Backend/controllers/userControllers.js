const getHello = (req, res) => {
    res.json({
        message: "Hello from controller 🚀",
    });
};

module.exports = {
    getHello,
};