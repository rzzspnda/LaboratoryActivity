import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private reviewRepository: Repository<Review>,
  ) {}

  create(data: any) {
    const review = this.reviewRepository.create(data);
    return this.reviewRepository.save(review);
  }

  async getAverageRating(movieId: number) {
    const result = await this.reviewRepository
      .createQueryBuilder('review')
      .select('AVG(review.rating)', 'average')
      .where('review.movieId = :movieId', { movieId })
      .getRawOne();

    return result.average;
  }
}
