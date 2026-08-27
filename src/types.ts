export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  description: string;
  benefits: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  dateRange: string;
  image: string;
  category: string;
}

export interface WorkStepItem {
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface TestimonialSlide {
  id: number;
  testimonials: TestimonialItem[];
}
