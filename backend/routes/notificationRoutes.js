const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/notifications
// @desc    Get all notifications for logged in user
router.get('/', protect, async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   PUT /api/notifications/:id/read
// @desc    Mark a notification as read
router.put('/:id/read', protect, async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    // Ensure user owns the notification
    if (notification.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    notification.isRead = true;
    const updatedNotification = await notification.save();

    res.json(updatedNotification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   PUT /api/notifications/read-all
// @desc    Mark all user notifications as read
router.put('/read-all', protect, async (req, res) => {
  try {
    await Notification.updateMany(
      { user: req.user.id, isRead: false },
      { $set: { isRead: true } }
    );

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   DELETE /api/notifications/:id
// @desc    Delete a notification
router.delete('/:id', protect, async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    if (notification.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await notification.deleteOne();
    res.json({ message: 'Notification removed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   POST /api/notifications/simulate-price-drop
// @desc    Simulate a price drop alert (Developer Tool)
router.post('/simulate-price-drop', protect, async (req, res) => {
  try {
    const notification = await Notification.create({
      user: req.user.id,
      type: 'Price Drop Alert',
      title: 'Price Drop Alert! 💸',
      message: 'Great news! Your watched fare to Goa just dropped by Rs. 1,200. Book now before prices rise again.'
    });
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// @route   POST /api/notifications/simulate-travel-reminder
// @desc    Simulate a travel reminder (Developer Tool)
router.post('/simulate-travel-reminder', protect, async (req, res) => {
  try {
    const notification = await Notification.create({
      user: req.user.id,
      type: 'Travel Reminder',
      title: 'Upcoming Trip Reminder ✈️',
      message: 'Your flight to Bengaluru is tomorrow at 10:00 AM. Web check-in is now open. Keep a valid photo ID ready for travel.'
    });
    res.status(201).json(notification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
