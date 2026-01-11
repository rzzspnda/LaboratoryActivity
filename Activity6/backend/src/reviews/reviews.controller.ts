import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(@Body() body: any) {
    return this.reviewsService.create(body);
  }

  @Get('average/:movieId')
  getAverage(@Param('movieId') movieId: string) {
    return this.reviewsService.getAverageRating(+movieId);
  }
}
