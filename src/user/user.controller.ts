import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
@Controller('user')
export class UserController {
  @Get()
  findAll(@Query() params: any) {
    return [params, 'user'];
  }
  @Get(':id')
  findone(@Param('id') id: string) {
    return { id };
  }
  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    return {
      name: createUserDto.name,
      email: createUserDto.email,
      password: createUserDto.password || '',
    };
  }
  @Put(':id')
  updateUser(@Param('id') id: string, @Body() updateUserDto: CreateUserDto) {
    return {
      name: updateUserDto.name,
      email: updateUserDto.email,
      password: updateUserDto.password || '',
      id,
    };
  }
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  deleteUser(@Param('id') id: string) {
    return id;
  }
}
