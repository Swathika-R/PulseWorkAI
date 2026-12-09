import fs from 'fs';

const readfile = (req, res) => {
    fs.readFile('./sample.txt', 'utf-8', (err, data) => {
        if (err) {
            return res.status(500).send(err.message);
        }

        res.send(data);
    });
};

export default readfile;