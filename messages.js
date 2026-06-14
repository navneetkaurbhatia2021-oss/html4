const router = require('express').Router();
const Message = require('../models/Message');
const authMiddleware = require('../middleware/auth');

router.post('/message', authMiddleware, async (req, res) => {
  try {
    const { name, email, subject, body } = req.body;
    if (!name || !email || !subject || !body)
      return res.status(400).json({ error: 'name, email, subject and body are required' });

    const message = await Message.create({ userId: req.user.id, name, email, subject, body });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/message/:id', authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find({ userId: req.params.id }).sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/notes/:id', authMiddleware, async (req, res) => {
  try {
    const { notes } = req.body;
    if (notes === undefined) return res.status(400).json({ error: 'notes field required' });

    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ error: 'Message not found' });
    if (message.userId.toString() !== req.user.id)
      return res.status(403).json({ error: 'Forbidden' });

    message.notes = notes;
    await message.save();
    res.json(message);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/message/:id/delete', authMiddleware, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ error: 'Message not found' });
    if (message.userId.toString() !== req.user.id)
      return res.status(403).json({ error: 'Forbidden' });

    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: 'Message deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
