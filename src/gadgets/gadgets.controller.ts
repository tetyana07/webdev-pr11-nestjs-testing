import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { GadgetsService } from './gadgets.service';
import { CreateGadgetDto } from './dto/create-gadget.dto';
import { UpdateGadgetDto } from './dto/update-gadget.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Гаджети та електроніка')
@Controller('gadgets')
export class GadgetsController {
  constructor(private readonly gadgetsService: GadgetsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Створення нового гаджета' })
  @ApiResponse({ status: 201, description: 'Гаджет успішно додано до бази' })
  @ApiResponse({ status: 400, description: 'Некоректні вхідні валідаційні дані' })
  @ApiResponse({ status: 401, description: 'Помилка авторизації (відсутній токен)' })
  create(@Body() dto: CreateGadgetDto) {
    return this.gadgetsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Отримання списку всіх гаджетів' })
  @ApiResponse({ status: 200, description: 'Список гаджетів' })
  findAll() {
    return this.gadgetsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Отримання гаджета за ідентифікатором' })
  @ApiResponse({ status: 200, description: 'Гаджет знайдено' })
  @ApiResponse({ status: 400, description: 'Ідентифікатор не є UUID' })
  @ApiResponse({ status: 404, description: 'Гаджет не знайдено' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.gadgetsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Оновлення даних гаджета' })
  @ApiResponse({ status: 200, description: 'Гаджет оновлено' })
  @ApiResponse({ status: 400, description: 'Некоректні вхідні валідаційні дані' })
  @ApiResponse({ status: 401, description: 'Помилка авторизації (відсутній токен)' })
  @ApiResponse({ status: 404, description: 'Гаджет не знайдено' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateGadgetDto) {
    return this.gadgetsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Видалення гаджета' })
  @ApiResponse({ status: 200, description: 'Гаджет видалено' })
  @ApiResponse({ status: 401, description: 'Помилка авторизації (відсутній токен)' })
  @ApiResponse({ status: 404, description: 'Гаджет не знайдено' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.gadgetsService.remove(id);
  }
}
