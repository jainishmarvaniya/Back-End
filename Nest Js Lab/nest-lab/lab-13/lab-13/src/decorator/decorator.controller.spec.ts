import { Test, TestingModule } from '@nestjs/testing';
import { DecoratorController } from './decorator.controller';

describe('DecoratorController', () => {
  let controller: DecoratorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DecoratorController],
    }).compile();

    controller = module.get<DecoratorController>(DecoratorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
