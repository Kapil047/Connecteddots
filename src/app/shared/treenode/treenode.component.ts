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
    this.createTree();
  }

  createTree() {
    const element = this.chartContainer.nativeElement;

    // Append the svg object to the div element
    this.svg = d3.select(element)
      .append('svg')
      .attr('width', this.width + this.margin.right + this.margin.left)
      .attr('height', this.height + this.margin.top + this.margin.bottom)
      .append('g')
      .attr('transform', `translate(${this.margin.left},${this.margin.top})`);

    // Tree layout
    this.treeLayout = d3.tree().size([this.width, this.height]);

    // Create the hierarchy
    this.root = d3.hierarchy(this.data);
    this.root = this.treeLayout(this.root);

    // Create links (lines between nodes)
    const link = this.svg.selectAll('.link')
      .data(this.root.links())
      .enter().append('path')
      .attr('class', 'link')
      .attr('d', d3.linkVertical()
        .x(d => d[0])
        .y(d => d[1])
      )
      .style('fill', 'none')
      .style('stroke', '#ccc')
      .style('stroke-width', '2px');

    // Create nodes (circles for each data point)
    const node = this.svg.selectAll('.node')
      .data(this.root.descendants())
      .enter().append('g')
      .attr('class', 'node')
      .attr('transform', (d: any) => `translate(${d.x},${d.y})`);

    // Append circles to nodes
    node.append('circle')
      .attr('r', 10)
      .style('fill', '#ffcc00')
      .style('stroke', '#999');

    // Append text labels to nodes
    node.append('text')
      .attr('dy', '.35em')
      .attr('x', (d: any) => (d.children ? -15 : 15))
      .attr('text-anchor', (d: any) => (d.children ? 'end' : 'start'))
      .text((d: any) => d.data.name);
  }
}
