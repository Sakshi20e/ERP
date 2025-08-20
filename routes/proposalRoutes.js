const express = require('express');
const router = express.Router();
const proposalController = require('../controllers/proposalController');
const authMiddleware = require('../middleware/authMiddleware');
const checkPermission = require('../middleware/checkPermission');

router.use(authMiddleware);

router.post('/', proposalController.createProposal);
router.get('/', proposalController.getProposals);
router.get('/:id', proposalController.getProposal); // ✅ FIXED route name
router.put('/:id', proposalController.updateProposal);
router.delete('/:id', proposalController.deleteProposal);
// Add - sirf admin / super_admin
router.post('/', checkPermission('canAdd'), proposalController.createProposal);

// Edit - sirf admin / super_admin
router.put('/:id', checkPermission('canEdit'), proposalController.updateProposal);

// Delete - sirf admin / super_admin
router.delete('/:id', checkPermission('canDelete'), proposalController.deleteProposal);


module.exports = router;



