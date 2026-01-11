import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private movieRepository: Repository<Movie>,
  ) {}

  create(data: any) {
    const movie = this.movieRepository.create(data);
    return this.movieRepository.save(movie);
  }

  findAll() {
    return this.movieRepository.find();
  }

  remove(id: number) {
    return this.movieRepository.delete(id);
  }
}
