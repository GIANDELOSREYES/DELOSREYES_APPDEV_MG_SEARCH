import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-search-results',
  imports: [CommonModule,RouterModule,FormsModule],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css'
})
export class SearchResults implements OnInit {
  search: any='';

  articles=[
    {title:'University of Baguio: Home of The Best IT professionals', url:'www.ubaguio.edu', desc:'University of Baguio is among of those ten of the top universities nationwide to be recognized by CHED and DOST'},
    {title:'Master the Art of Cooking with Expert Chefs', url:'www.cookingmasterclass.com', desc:'Cooking Masterclass offers a variety of courses, with top chefs guiding you to master culinary skills and create exquisite dishes from around the world.'},
    {title:'Software Engineering: Building the Future of Tech', url:'www.softwareengineeringcourse.com', desc:'Join our Software Engineering program, designed to equip you with the skills needed to develop innovative software solutions and thrive in a fast-evolving tech industry.'},
    {title:'Science: Unlocking the Mysteries of the Universe', url:'www.scienceuniverse.com', desc:'Explore the fascinating world of science through cutting-edge research and discoveries that challenge our understanding of the universe.'},
    {title:'Mathematics: The Language of the Universe', url:'www.mathgenius.com', desc:'Our Mathematics program focuses on developing critical thinking and problem-solving skills to solve complex challenges in science, technology, and beyond.'},
    {title:'Photography: Capturing Moments in Time', url:'www.photographystudio.com', desc:'Photography Studio provides expert training to help you master the art of capturing stunning photos, from portraits to landscapes, with professional guidance.'},
    {title:'Digital Marketing: Growing Your Brand Online', url:'www.digitalmarketingacademy.com', desc:'Learn the latest digital marketing strategies and tools to boost your online presence and grow your brand in the competitive digital world.'},
    {title:'Creative Writing: Bringing Stories to Life', url:'www.writersworkshop.com', desc:'Our Creative Writing course nurtures your writing talent, helping you craft compelling stories that captivate and inspire readers.'}
  ]

  constructor(private route: ActivatedRoute){}

  ngOnInit(){
    this.route.queryParams.subscribe(params =>{ this.search=params['searchTerm']||''})
  }

  get filteredArticles(){
    return this.articles.filter(
      p => (p.title.toLowerCase()).includes(this.search.toLowerCase()) ||
            (p.desc.toLowerCase()).includes(this.search.toLowerCase())
    );
  }

}
