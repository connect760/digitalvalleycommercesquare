var DigitalCommerceSquare = pc.createScript('digitalCommerceSquare');

/*
 * Digital Commerce Square — PlayCanvas V1 scene bootstrap
 * Runtime-safe legacy PlayCanvas Script asset.
 * Replaces the starter sample geometry, frames the district, and builds
 * a compact architectural masterplan using native primitives.
 */

DigitalCommerceSquare.prototype.initialize = function () {
    var app = this.app;
    var root = app.root;
    var host = this.entity;

    // Remove only the starter-demo entities. The camera and light are reused.
    ['Ball', 'Platforms', '2D Screen'].forEach(function (name) {
        var sample = root.findByName(name);
        if (sample && sample !== host) sample.enabled = false;
    });

    // Place the generator root at the world origin and reset its transform.
    host.setPosition(0, 0, 0);
    host.setRotation(0, 0, 0);
    host.setLocalScale(1, 1, 1);

    function makeMaterial(rgb, opts) {
        opts = opts || {};
        var m = new pc.StandardMaterial();
        m.diffuse = new pc.Color(rgb[0], rgb[1], rgb[2]);
        m.metalness = opts.metalness || 0;
        m.gloss = opts.gloss === undefined ? 0.45 : opts.gloss;
        if (opts.emissive) {
            m.emissive = new pc.Color(opts.emissive[0], opts.emissive[1], opts.emissive[2]);
            m.emissiveIntensity = opts.emissiveIntensity || 0.25;
        }
        m.update();
        return m;
    }

    var M = {
        ground: makeMaterial([0.075, 0.105, 0.14]),
        road: makeMaterial([0.035, 0.055, 0.08]),
        stone: makeMaterial([0.55, 0.59, 0.62]),
        lightStone: makeMaterial([0.76, 0.78, 0.77]),
        glass: makeMaterial([0.035, 0.22, 0.31], { metalness: 0.35, gloss: 0.8 }),
        glassLit: makeMaterial([0.04, 0.25, 0.32], { metalness: 0.2, emissive: [0.02, 0.12, 0.16], emissiveIntensity: 0.45 }),
        gold: makeMaterial([0.72, 0.48, 0.19], { metalness: 0.72, gloss: 0.7 }),
        white: makeMaterial([0.88, 0.9, 0.88], { metalness: 0.12 }),
        green: makeMaterial([0.07, 0.27, 0.17]),
        green2: makeMaterial([0.12, 0.39, 0.23]),
        water: makeMaterial([0.015, 0.32, 0.43], { metalness: 0.35, gloss: 0.9, emissive: [0.0, 0.08, 0.12], emissiveIntensity: 0.3 }),
        sign: makeMaterial([0.025, 0.07, 0.13], { metalness: 0.25 })
    };

    function addBox(name, pos, scale, mat, type) {
        var e = new pc.Entity(name);
        e.addComponent('render', { type: type || 'box' });
        e.setLocalPosition(pos[0], pos[1], pos[2]);
        e.setLocalScale(scale[0], scale[1], scale[2]);
        e.render.material = mat;
        host.addChild(e);
        return e;
    }

    function addBuilding(x, z, index, side) {
        var width = 7.5;
        var depth = 6.2;
        var height = 5.2 + (index % 3) * 0.65;
        addBox('Merchant Pavilion ' + side + '-' + index, [x, height / 2, z], [width, height, depth], M.stone);
        addBox('Glazed Shopfront ' + side + '-' + index, [x, 1.65, z + (side === 'W' ? depth / 2 + 0.035 : -depth / 2 - 0.035)], [5.7, 2.65, 0.09], M.glassLit);
        addBox('Gold Canopy ' + side + '-' + index, [x, 3.2, z + (side === 'W' ? depth / 2 + 0.25 : -depth / 2 - 0.25)], [6.2, 0.35, 0.75], M.gold);
        addBox('Roof Cap ' + side + '-' + index, [x, height + 0.12, z], [7.85, 0.24, 6.55], M.white);
        addBox('Sign Panel ' + side + '-' + index, [x, 4.25, z + (side === 'W' ? depth / 2 + 0.1 : -depth / 2 - 0.1)], [3.8, 0.62, 0.14], M.sign);
        addBox('Sign Gold Line ' + side + '-' + index, [x, 3.91, z + (side === 'W' ? depth / 2 + 0.11 : -depth / 2 - 0.11)], [3.8, 0.045, 0.16], M.gold);
        // Vertical corner piers give each pavilion a legible architectural frame.
        [-1, 1].forEach(function (sx) {
            addBox('Facade Pier', [x + sx * 3.55, height / 2, z + (side === 'W' ? 3.13 : -3.13)], [0.22, height, 0.22], M.gold);
        });
    }

    // 96 x 104 metre site base and boulevard.
    addBox('Masterplan Site', [0, -0.55, 0], [96, 0.8, 104], M.ground);
    addBox('Central Boulevard', [0, -0.08, 0], [12, 0.16, 96], M.road);
    addBox('West Promenade', [-9, 0.02, 0], [5.5, 0.18, 96], M.lightStone);
    addBox('East Promenade', [9, 0.02, 0], [5.5, 0.18, 96], M.lightStone);
    addBox('West Retail Terrace', [-25, 0.02, 0], [23, 0.18, 96], M.stone);
    addBox('East Retail Terrace', [25, 0.02, 0], [23, 0.18, 96], M.stone);

    // Boulevard lane dividers.
    for (var rz = -43; rz <= 43; rz += 6) {
        addBox('Boulevard Dash', [0, 0.025, rz], [0.16, 0.035, 2.4], M.gold);
    }

    // 14 merchant pavilions, seven per side, with a generous central walk.
    for (var i = 0; i < 7; i++) {
        var z = -39 + i * 13;
        addBuilding(-25, z, i + 1, 'W');
        addBuilding(25, z, i + 1, 'E');
    }

    // Central civic plaza and reflecting water basin.
    addBox('Central Civic Plaza', [0, 0.16, 0], [11.5, 0.24, 17], M.lightStone);
    addBox('Reflecting Pool Outer', [0, 0.31, 0], [7.5, 0.12, 10.5], M.gold);
    addBox('Reflecting Pool', [0, 0.39, 0], [7.1, 0.12, 10.1], M.water);
    addBox('Plaza North Pavilion', [0, 2.1, -10.5], [10, 4.2, 1.2], M.glass);
    addBox('Plaza South Pavilion', [0, 2.1, 10.5], [10, 4.2, 1.2], M.glass);

    // Four landmark towers at the corners of the initial district.
    var towers = [
        [-39, -39, 13, 20], [39, -39, 14, 23],
        [-39, 39, 12, 18], [39, 39, 15, 25]
    ];
    towers.forEach(function (t, idx) {
        addBox('Landmark Tower ' + (idx + 1), [t[0], t[3] / 2, t[1]], [t[2], t[3], t[2]], M.glass);
        addBox('Tower Crown ' + (idx + 1), [t[0], t[3] + 0.35, t[1]], [t[2] + 0.8, 0.7, t[2] + 0.8], M.gold);
        for (var fy = 3; fy < t[3] - 1; fy += 3) {
            addBox('Tower Floor Band', [t[0], fy, t[1]], [t[2] + 0.12, 0.12, t[2] + 0.12], M.gold);
        }
    });

    // Trees, planters and lighting along both promenades.
    for (var ti = 0; ti < 12; ti++) {
        var tz = -44 + ti * 8;
        [-1, 1].forEach(function (side) {
            var tx = side * 11.2;
            addBox('Tree Planter', [tx, 0.25, tz], [2.8, 0.45, 2.8], M.stone);
            addBox('Tree Trunk', [tx, 1.65, tz], [0.38, 2.8, 0.38], M.gold, 'cylinder');
            addBox('Tree Canopy', [tx, 3.55, tz], [2.8, 3.0, 2.8], M.green2, 'sphere');
            addBox('Path Light Pole', [side * 14.5, 2.1, tz], [0.13, 4.2, 0.13], M.gold, 'cylinder');
            addBox('Path Light Head', [side * 14.5, 4.25, tz], [0.85, 0.24, 0.85], M.white);
        });
    }

    // Arrival gateway and illuminated name marker.
    addBox('Gateway Left Pier', [-8.5, 5, -48], [1.1, 10, 1.1], M.gold);
    addBox('Gateway Right Pier', [8.5, 5, -48], [1.1, 10, 1.1], M.gold);
    addBox('Gateway Header', [0, 10, -48], [18, 1.1, 1.1], M.gold);
    addBox('Arrival Forecourt', [0, 0.12, -54], [35, 0.18, 10], M.lightStone);

    // Frame the generated district in the existing PlayCanvas camera.
    var camera = root.findByName('Camera');
    if (camera) {
        camera.setPosition(112, 105, 128);
        camera.lookAt(0, 3, 0);
        if (camera.camera) {
            camera.camera.nearClip = 0.1;
            camera.camera.farClip = 500;
            camera.camera.fov = 48;
            camera.camera.clearColor = new pc.Color(0.035, 0.055, 0.09);
        }
    }

    var light = root.findByName('Light');
    if (light) {
        light.setPosition(45, 85, 35);
        light.setEulerAngles(48, 35, 0);
        if (light.light) {
            light.light.intensity = 2.2;
            light.light.castShadows = true;
        }
    }

    console.log('[DCS] PlayCanvas district generated: 14 merchant pavilions, 4 landmark towers, civic plaza, boulevard and park promenade.');
};

DigitalCommerceSquare.prototype.update = function (dt) {};
