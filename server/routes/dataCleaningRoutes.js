const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');





const { handleAutoDatatypes, handleManualDatatypes } = require("../controllers/data_cleaning/datatype.controller");
const { getColumnNames } = require("../controllers/data_cleaning/column.controller");
const { handleMissingValues } = require('../controllers/data_cleaning/handleMissingValues.controller');
const { handleOutliers } = require('../controllers/data_cleaning/handleOutliers.controller');
const { handleDuplicates } = require('../controllers/data_cleaning/handleDuplicates.controller');
const { encodeCategorical } = require('../controllers/data_cleaning/encodeCategorical.controller');
const { featureScaling } = require('../controllers/data_cleaning/featureScaling.controller');



router.post("/datatype/auto", auth, handleAutoDatatypes);
router.post("/datatype/manual", auth, handleManualDatatypes);
router.get('/columns', auth, getColumnNames);

// 2. Missing Values
router.post('/handle-missing-values',auth, handleMissingValues);        // Body: { filePath }

// 3. Outliers
router.post('/handle-outliers',auth, handleOutliers);                   // Body: { filePath }

// 4. Duplicates
router.post('/handle-duplicates',auth, handleDuplicates);               // Body: { filePath }

// 5. Encoding
router.post('/encode-categorical',auth, encodeCategorical);             // Body: { filePath }

// 6. Feature Scaling
router.post('/feature-scaling',auth, featureScaling);                   // Body: { filePath }



module.exports = router;

