router.put('/update-tracking/:orderId', async (req, res) => {
  const { trackingNumber, status } = req.body;

  await Order.findByIdAndUpdate(req.params.orderId, {
    trackingNumber,
    status
  });

  res.json({ message: 'Tracking updated' });
});