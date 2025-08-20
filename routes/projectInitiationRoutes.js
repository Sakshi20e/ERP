const express = require('express');
const router = express.Router();

const {
  createProject,
  getAllProjects,
  getProjectById,
  updateProject,
  deleteProject,

} = require('../controllers/projectInitiationController');

const protect = require('../middleware/authMiddleware');
const checkPermission = require('../middleware/checkPermission');
const projectInitiationController = require('../controllers/projectInitiationController');

// Routes

router.post('/', protect, createProject);
router.get('/', protect, getAllProjects);

router.get('/dropdown-options', projectInitiationController.getDropdownOptions);

router.get('/schemes', projectInitiationController.getSchemes);
router.get('/sanctions/:scheme', protect, projectInitiationController.getSanctionsByScheme);
router.get('/states/:sanction', protect, projectInitiationController.getStatesBySanction);
router.get('/districts/:state', protect, projectInitiationController.getDistrictsByState);
router.get('/:id', protect, getProjectById);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);
router.post('/', protect, checkPermission('canAdd'), createProject);
router.put('/:id', protect, checkPermission('canEdit'), updateProject);
router.delete('/:id', protect, checkPermission('canDelete'), deleteProject);

module.exports = router;
