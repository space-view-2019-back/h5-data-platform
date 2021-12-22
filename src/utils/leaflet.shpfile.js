"use strict";
import * as L from "leaflet";

/* global cw, shp */
L.Shapefile = L.GeoJSON.extend({
  options: {
<<<<<<< HEAD:src/utils/leaflet.shpfile.js
    importUrl: 'shp.js'
=======
    importUrl: "@/utils/shp",
>>>>>>> fdf6f6a29263f74754e6559af4648535e23c928c:public/leaflet.shpfile.js
  },

  initialize: function (file, options) {
    L.Util.setOptions(this, options);
    if (typeof cw !== "undefined") {
      /*eslint-disable no-new-func*/
      if (!options.isArrayBuffer) {
        this.worker = cw(
          new Function(
            "data",
            "cb",
            'importScripts("' +
              this.options.importUrl +
              '");shp(data).then(cb);'
          )
        );
      } else {
        this.worker = cw(
          new Function(
            "data",
            'importScripts("' +
              this.options.importUrl +
              '"); return shp.parseZip(data);'
          )
        );
      }
      /*eslint-enable no-new-func*/
    }
    L.GeoJSON.prototype.initialize.call(
      this,
      {
        features: [],
      },
      options
    );
    this.addFileData(file);
  },

  addFileData: function (file) {
    var self = this;
    this.fire("data:loading");
    if (typeof file !== "string" && !("byteLength" in file)) {
      var data = this.addData(file);
      this.fire("data:loaded");
      return data;
    }
    if (!this.worker) {
      shp(file)
        .then(function (data) {
          self.addData(data);
          self.fire("data:loaded");
        })
        .catch(function (err) {
          self.fire("data:error", err);
        });
      return this;
    }
    var promise;
    if (this.options.isArrayBufer) {
      promise = this.worker.data(file, [file]);
    } else {
      promise = this.worker.data(cw.makeUrl(file));
    }

    promise
      .then(function (data) {
        self.addData(data);
        self.fire("data:loaded");
        self.worker.close();
      })
      .then(
        function () {},
        function (err) {
          self.fire("data:error", err);
        }
      );
    return this;
  },
});

L.shapefile = function (a, b, c) {
  return new L.Shapefile(a, b, c);
};
