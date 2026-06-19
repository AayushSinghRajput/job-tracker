import { Router } from 'express';
import { applicationController } from '../controllers/application.controller';
import { validate } from '../middleware/validate.middleware';
import {
  createApplicationSchema,
  updateApplicationSchema,
  applicationQuerySchema,
} from '../validators/application.validator';

const router = Router();

router.get(
  '/',
  validate(applicationQuerySchema, 'query'),
  applicationController.getAll.bind(applicationController)
);

router.get('/:id', applicationController.getById.bind(applicationController));

router.post(
  '/',
  validate(createApplicationSchema, 'body'),
  applicationController.create.bind(applicationController)
);

router.patch(
  '/:id',
  validate(updateApplicationSchema, 'body'),
  applicationController.update.bind(applicationController)
);

router.delete('/:id', applicationController.delete.bind(applicationController));

export default router;
