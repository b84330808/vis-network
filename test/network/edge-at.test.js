import { expect } from "chai";

import { Network } from "../../lib/network/Network.js";
import { canvasMockify } from "../canvas-mock.js";

describe("Network.getEdgeAt", function () {
  before(function () {
    this.jsdom_global = canvasMockify("<div id='mynetwork'></div>");
    this.container = document.getElementById("mynetwork");
  });

  after(function () {
    this.jsdom_global();
  });

  [
    "dynamic",
    "continuous",
    "discrete",
    "diagonalCross",
    "straightCross",
    "horizontal",
    "vertical",
    "curvedCW",
    "curvedCCW",
    "cubicBezier",
  ].forEach(function (type) {
    it(`finds a ${type} edge along its whole length`, function () {
      const network = new Network(
        this.container,
        {
          nodes: [
            { id: 1, x: 0, y: 0 },
            { id: 2, x: 1000, y: 400 },
          ],
          edges: [{ id: "E", from: 1, to: 2 }],
        },
        { edges: { smooth: { type, roundness: 0.5 } }, physics: false },
      );

      try {
        const { edgeType } = network.body.edges.E;
        for (const position of [0, 0.05, 0.5, 0.92, 0.95, 0.98, 1]) {
          const point = edgeType.getPoint(position);
          expect(
            network.getEdgeAt(network.canvasToDOM(point)),
            `at ${position * 100} % of the edge`,
          ).to.equal("E");
        }
      } finally {
        network.destroy();
      }
    });
  });
});
