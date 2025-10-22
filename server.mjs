import express from 'express';
import cors from 'cors';

const PORT = process.env.PORT || 3000;
const app = express();
app.use(cors());
app.get('/team-role/:teamId', (req, res) => {
  const { teamId } = req.params;
  let role = null;
  if (teamId.startsWith('e-')) {
    role = 'engineering';
  } else if (teamId.startsWith('b-')) {
    role = 'business';
  }
  if (role) {
    return res.status(200).json({ role });
  }
  return res.status(404).end();
});

app.listen(PORT, () => {
  console.log('Server started successfully and listen on port : ', PORT);
});
