import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { 
  faChevronRight,
  faHouse,
  IconDefinition
} from '@fortawesome/free-solid-svg-icons';

interface Parent {
  route: string;
  label: string;
  icon: IconDefinition;
}

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.css']
})
export class BreadcrumbComponent implements OnInit {

  label: string = '';
  parents: Array<Parent> = [];

  faChevronRight = faChevronRight;
  faHouse = faHouse;

  constructor(
    private readonly activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.label = this.activatedRoute.snapshot.data['breadcrumb'].label;
    this.parents = this.activatedRoute.snapshot.data['breadcrumb']['parents'];
  }
}
