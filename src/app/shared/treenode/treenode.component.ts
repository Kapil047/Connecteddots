import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import * as d3 from 'd3';

@Component({
  selector: 'app-tree-node',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './treenode.component.html',
  styleUrl: './treenode.component.css'
})
export class TreenodeComponent {
  @ViewChild('treeContainer', { static: true }) private chartContainer!: ElementRef;
  @Input() data: any; // Input for hierarchical data
  
  private margin = { top: 20, right: 120, bottom: 20, left: 120 };
  private width = 960 - this.margin.right - this.margin.left;
  private height = 600 - this.margin.top - this.margin.bottom;
  private svg: any;
  private treeLayout: any;
  private root: any;

  constructor() { }

  ngOnInit(): void {
    console.log(this.data);
  }

 
}
