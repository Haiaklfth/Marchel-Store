var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// wrangler-modules-watch:wrangler:modules-watch
var init_wrangler_modules_watch = __esm({
  "wrangler-modules-watch:wrangler:modules-watch"() {
    init_modules_watch_stub();
  }
});

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js
var init_modules_watch_stub = __esm({
  "../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js"() {
    init_wrangler_modules_watch();
  }
});

// node_modules/@prisma/client-runtime-utils/dist/index.js
var require_dist = __commonJS({
  "node_modules/@prisma/client-runtime-utils/dist/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = /* @__PURE__ */ __name((target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    }, "__export");
    var __copyProps2 = /* @__PURE__ */ __name((to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: /* @__PURE__ */ __name(() => from[key], "get"), enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    }, "__copyProps");
    var __toCommonJS = /* @__PURE__ */ __name((mod2) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod2), "__toCommonJS");
    var index_exports = {};
    __export2(index_exports, {
      AnyNull: /* @__PURE__ */ __name(() => AnyNull2, "AnyNull"),
      AnyNullClass: /* @__PURE__ */ __name(() => AnyNullClass, "AnyNullClass"),
      DbNull: /* @__PURE__ */ __name(() => DbNull2, "DbNull"),
      DbNullClass: /* @__PURE__ */ __name(() => DbNullClass, "DbNullClass"),
      Decimal: /* @__PURE__ */ __name(() => Decimal2, "Decimal"),
      JsonNull: /* @__PURE__ */ __name(() => JsonNull2, "JsonNull"),
      JsonNullClass: /* @__PURE__ */ __name(() => JsonNullClass, "JsonNullClass"),
      NullTypes: /* @__PURE__ */ __name(() => NullTypes2, "NullTypes"),
      ObjectEnumValue: /* @__PURE__ */ __name(() => ObjectEnumValue2, "ObjectEnumValue"),
      PrismaClientInitializationError: /* @__PURE__ */ __name(() => PrismaClientInitializationError2, "PrismaClientInitializationError"),
      PrismaClientKnownRequestError: /* @__PURE__ */ __name(() => PrismaClientKnownRequestError2, "PrismaClientKnownRequestError"),
      PrismaClientRustError: /* @__PURE__ */ __name(() => PrismaClientRustError, "PrismaClientRustError"),
      PrismaClientRustPanicError: /* @__PURE__ */ __name(() => PrismaClientRustPanicError2, "PrismaClientRustPanicError"),
      PrismaClientUnknownRequestError: /* @__PURE__ */ __name(() => PrismaClientUnknownRequestError2, "PrismaClientUnknownRequestError"),
      PrismaClientValidationError: /* @__PURE__ */ __name(() => PrismaClientValidationError2, "PrismaClientValidationError"),
      Sql: /* @__PURE__ */ __name(() => Sql2, "Sql"),
      empty: /* @__PURE__ */ __name(() => empty2, "empty"),
      hasBatchIndex: /* @__PURE__ */ __name(() => hasBatchIndex, "hasBatchIndex"),
      isAnyNull: /* @__PURE__ */ __name(() => isAnyNull2, "isAnyNull"),
      isDbNull: /* @__PURE__ */ __name(() => isDbNull2, "isDbNull"),
      isJsonNull: /* @__PURE__ */ __name(() => isJsonNull2, "isJsonNull"),
      isObjectEnumValue: /* @__PURE__ */ __name(() => isObjectEnumValue2, "isObjectEnumValue"),
      join: /* @__PURE__ */ __name(() => join2, "join"),
      raw: /* @__PURE__ */ __name(() => raw2, "raw"),
      sql: /* @__PURE__ */ __name(() => sql, "sql")
    });
    module.exports = __toCommonJS(index_exports);
    function hasBatchIndex(value) {
      return typeof value["batchRequestIdx"] === "number";
    }
    __name(hasBatchIndex, "hasBatchIndex");
    function setClassName(classObject, name) {
      Object.defineProperty(classObject, "name", {
        value: name,
        configurable: true
      });
    }
    __name(setClassName, "setClassName");
    var PrismaClientInitializationError2 = class _PrismaClientInitializationError extends Error {
      static {
        __name(this, "_PrismaClientInitializationError");
      }
      clientVersion;
      errorCode;
      retryable;
      constructor(message, clientVersion, errorCode) {
        super(message);
        this.name = "PrismaClientInitializationError";
        this.clientVersion = clientVersion;
        this.errorCode = errorCode;
        Error.captureStackTrace(_PrismaClientInitializationError);
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientInitializationError";
      }
    };
    setClassName(PrismaClientInitializationError2, "PrismaClientInitializationError");
    var PrismaClientKnownRequestError2 = class extends Error {
      static {
        __name(this, "PrismaClientKnownRequestError");
      }
      code;
      meta;
      clientVersion;
      batchRequestIdx;
      constructor(message, { code, clientVersion, meta, batchRequestIdx }) {
        super(message);
        this.name = "PrismaClientKnownRequestError";
        this.code = code;
        this.clientVersion = clientVersion;
        this.meta = meta;
        Object.defineProperty(this, "batchRequestIdx", {
          value: batchRequestIdx,
          enumerable: false,
          writable: true
        });
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientKnownRequestError";
      }
    };
    setClassName(PrismaClientKnownRequestError2, "PrismaClientKnownRequestError");
    function getBacktrace(log3) {
      if (log3.fields?.message) {
        let str = log3.fields?.message;
        if (log3.fields?.file) {
          str += ` in ${log3.fields.file}`;
          if (log3.fields?.line) {
            str += `:${log3.fields.line}`;
          }
          if (log3.fields?.column) {
            str += `:${log3.fields.column}`;
          }
        }
        if (log3.fields?.reason) {
          str += `
${log3.fields?.reason}`;
        }
        return str;
      }
      return "Unknown error";
    }
    __name(getBacktrace, "getBacktrace");
    function isPanic(err) {
      return err.fields?.message === "PANIC";
    }
    __name(isPanic, "isPanic");
    var PrismaClientRustError = class extends Error {
      static {
        __name(this, "PrismaClientRustError");
      }
      clientVersion;
      _isPanic;
      constructor({ clientVersion, error }) {
        const backtrace = getBacktrace(error);
        super(backtrace ?? "Unknown error");
        this._isPanic = isPanic(error);
        this.clientVersion = clientVersion;
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientRustError";
      }
      isPanic() {
        return this._isPanic;
      }
    };
    setClassName(PrismaClientRustError, "PrismaClientRustError");
    var PrismaClientRustPanicError2 = class extends Error {
      static {
        __name(this, "PrismaClientRustPanicError");
      }
      clientVersion;
      constructor(message, clientVersion) {
        super(message);
        this.name = "PrismaClientRustPanicError";
        this.clientVersion = clientVersion;
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientRustPanicError";
      }
    };
    setClassName(PrismaClientRustPanicError2, "PrismaClientRustPanicError");
    var PrismaClientUnknownRequestError2 = class extends Error {
      static {
        __name(this, "PrismaClientUnknownRequestError");
      }
      clientVersion;
      batchRequestIdx;
      constructor(message, { clientVersion, batchRequestIdx }) {
        super(message);
        this.name = "PrismaClientUnknownRequestError";
        this.clientVersion = clientVersion;
        Object.defineProperty(this, "batchRequestIdx", {
          value: batchRequestIdx,
          writable: true,
          enumerable: false
        });
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientUnknownRequestError";
      }
    };
    setClassName(PrismaClientUnknownRequestError2, "PrismaClientUnknownRequestError");
    var PrismaClientValidationError2 = class extends Error {
      static {
        __name(this, "PrismaClientValidationError");
      }
      name = "PrismaClientValidationError";
      clientVersion;
      constructor(message, { clientVersion }) {
        super(message);
        this.clientVersion = clientVersion;
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientValidationError";
      }
    };
    setClassName(PrismaClientValidationError2, "PrismaClientValidationError");
    var secret = /* @__PURE__ */ Symbol();
    var PRISMA_OBJECT_ENUM_VALUE = /* @__PURE__ */ Symbol.for("prisma.objectEnumValue");
    var ObjectEnumValue2 = class {
      static {
        __name(this, "ObjectEnumValue");
      }
      [PRISMA_OBJECT_ENUM_VALUE] = true;
      #representation;
      constructor(arg) {
        if (arg === secret) {
          this.#representation = `Prisma.${this._getName()}`;
        } else {
          this.#representation = `new Prisma.${this._getNamespace()}.${this._getName()}()`;
        }
      }
      _getName() {
        return this.constructor.name;
      }
      toString() {
        return this.#representation;
      }
    };
    function setClassName2(classObject, name) {
      Object.defineProperty(classObject, "name", {
        value: name,
        configurable: true
      });
    }
    __name(setClassName2, "setClassName2");
    var NullTypesEnumValue = class extends ObjectEnumValue2 {
      static {
        __name(this, "NullTypesEnumValue");
      }
      _getNamespace() {
        return "NullTypes";
      }
    };
    var DbNullClass = class extends NullTypesEnumValue {
      static {
        __name(this, "DbNullClass");
      }
      // Phantom private property to prevent structural type equality
      // eslint-disable-next-line no-unused-private-class-members
      #_brand_DbNull;
    };
    setClassName2(DbNullClass, "DbNull");
    var JsonNullClass = class extends NullTypesEnumValue {
      static {
        __name(this, "JsonNullClass");
      }
      // Phantom private property to prevent structural type equality
      // eslint-disable-next-line no-unused-private-class-members
      #_brand_JsonNull;
    };
    setClassName2(JsonNullClass, "JsonNull");
    var AnyNullClass = class extends NullTypesEnumValue {
      static {
        __name(this, "AnyNullClass");
      }
      // Phantom private property to prevent structural type equality
      // eslint-disable-next-line no-unused-private-class-members
      #_brand_AnyNull;
    };
    setClassName2(AnyNullClass, "AnyNull");
    var NullTypes2 = {
      DbNull: DbNullClass,
      JsonNull: JsonNullClass,
      AnyNull: AnyNullClass
    };
    var DbNull2 = new DbNullClass(secret);
    var JsonNull2 = new JsonNullClass(secret);
    var AnyNull2 = new AnyNullClass(secret);
    function isObjectEnumValue2(value) {
      return typeof value === "object" && value !== null && value[PRISMA_OBJECT_ENUM_VALUE] === true;
    }
    __name(isObjectEnumValue2, "isObjectEnumValue");
    function isDbNull2(value) {
      return value === DbNull2;
    }
    __name(isDbNull2, "isDbNull");
    function isJsonNull2(value) {
      return value === JsonNull2;
    }
    __name(isJsonNull2, "isJsonNull");
    function isAnyNull2(value) {
      return value === AnyNull2;
    }
    __name(isAnyNull2, "isAnyNull");
    var EXP_LIMIT = 9e15;
    var MAX_DIGITS = 1e9;
    var NUMERALS = "0123456789abcdef";
    var LN10 = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058";
    var PI = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789";
    var DEFAULTS = {
      // These values must be integers within the stated ranges (inclusive).
      // Most of these values can be changed at run-time using the `Decimal.config` method.
      // The maximum number of significant digits of the result of a calculation or base conversion.
      // E.g. `Decimal.config({ precision: 20 });`
      precision: 20,
      // 1 to MAX_DIGITS
      // The rounding mode used when rounding to `precision`.
      //
      // ROUND_UP         0 Away from zero.
      // ROUND_DOWN       1 Towards zero.
      // ROUND_CEIL       2 Towards +Infinity.
      // ROUND_FLOOR      3 Towards -Infinity.
      // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
      // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
      // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
      // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
      // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
      //
      // E.g.
      // `Decimal.rounding = 4;`
      // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
      rounding: 4,
      // 0 to 8
      // The modulo mode used when calculating the modulus: a mod n.
      // The quotient (q = a / n) is calculated according to the corresponding rounding mode.
      // The remainder (r) is calculated as: r = a - n * q.
      //
      // UP         0 The remainder is positive if the dividend is negative, else is negative.
      // DOWN       1 The remainder has the same sign as the dividend (JavaScript %).
      // FLOOR      3 The remainder has the same sign as the divisor (Python %).
      // HALF_EVEN  6 The IEEE 754 remainder function.
      // EUCLID     9 Euclidian division. q = sign(n) * floor(a / abs(n)). Always positive.
      //
      // Truncated division (1), floored division (3), the IEEE 754 remainder (6), and Euclidian
      // division (9) are commonly used for the modulus operation. The other rounding modes can also
      // be used, but they may not give useful results.
      modulo: 1,
      // 0 to 9
      // The exponent value at and beneath which `toString` returns exponential notation.
      // JavaScript numbers: -7
      toExpNeg: -7,
      // 0 to -EXP_LIMIT
      // The exponent value at and above which `toString` returns exponential notation.
      // JavaScript numbers: 21
      toExpPos: 21,
      // 0 to EXP_LIMIT
      // The minimum exponent value, beneath which underflow to zero occurs.
      // JavaScript numbers: -324  (5e-324)
      minE: -EXP_LIMIT,
      // -1 to -EXP_LIMIT
      // The maximum exponent value, above which overflow to Infinity occurs.
      // JavaScript numbers: 308  (1.7976931348623157e+308)
      maxE: EXP_LIMIT,
      // 1 to EXP_LIMIT
      // Whether to use cryptographically-secure random number generation, if available.
      crypto: false
      // true/false
    };
    var inexact;
    var quadrant;
    var external = true;
    var decimalError = "[DecimalError] ";
    var invalidArgument = decimalError + "Invalid argument: ";
    var precisionLimitExceeded = decimalError + "Precision limit exceeded";
    var cryptoUnavailable = decimalError + "crypto unavailable";
    var tag = "[object Decimal]";
    var mathfloor = Math.floor;
    var mathpow = Math.pow;
    var isBinary = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i;
    var isHex = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i;
    var isOctal = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i;
    var isDecimal = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
    var BASE = 1e7;
    var LOG_BASE = 7;
    var MAX_SAFE_INTEGER = 9007199254740991;
    var LN10_PRECISION = LN10.length - 1;
    var PI_PRECISION = PI.length - 1;
    var P = { toStringTag: tag };
    P.absoluteValue = P.abs = function() {
      var x = new this.constructor(this);
      if (x.s < 0) x.s = 1;
      return finalise(x);
    };
    P.ceil = function() {
      return finalise(new this.constructor(this), this.e + 1, 2);
    };
    P.clampedTo = P.clamp = function(min2, max2) {
      var k, x = this, Ctor = x.constructor;
      min2 = new Ctor(min2);
      max2 = new Ctor(max2);
      if (!min2.s || !max2.s) return new Ctor(NaN);
      if (min2.gt(max2)) throw Error(invalidArgument + max2);
      k = x.cmp(min2);
      return k < 0 ? min2 : x.cmp(max2) > 0 ? max2 : new Ctor(x);
    };
    P.comparedTo = P.cmp = function(y) {
      var i, j, xdL, ydL, x = this, xd = x.d, yd = (y = new x.constructor(y)).d, xs = x.s, ys = y.s;
      if (!xd || !yd) {
        return !xs || !ys ? NaN : xs !== ys ? xs : xd === yd ? 0 : !xd ^ xs < 0 ? 1 : -1;
      }
      if (!xd[0] || !yd[0]) return xd[0] ? xs : yd[0] ? -ys : 0;
      if (xs !== ys) return xs;
      if (x.e !== y.e) return x.e > y.e ^ xs < 0 ? 1 : -1;
      xdL = xd.length;
      ydL = yd.length;
      for (i = 0, j = xdL < ydL ? xdL : ydL; i < j; ++i) {
        if (xd[i] !== yd[i]) return xd[i] > yd[i] ^ xs < 0 ? 1 : -1;
      }
      return xdL === ydL ? 0 : xdL > ydL ^ xs < 0 ? 1 : -1;
    };
    P.cosine = P.cos = function() {
      var pr, rm, x = this, Ctor = x.constructor;
      if (!x.d) return new Ctor(NaN);
      if (!x.d[0]) return new Ctor(1);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + Math.max(x.e, x.sd()) + LOG_BASE;
      Ctor.rounding = 1;
      x = cosine(Ctor, toLessThanHalfPi(Ctor, x));
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return finalise(quadrant == 2 || quadrant == 3 ? x.neg() : x, pr, rm, true);
    };
    P.cubeRoot = P.cbrt = function() {
      var e, m, n, r, rep, s, sd, t, t3, t3plusx, x = this, Ctor = x.constructor;
      if (!x.isFinite() || x.isZero()) return new Ctor(x);
      external = false;
      s = x.s * mathpow(x.s * x, 1 / 3);
      if (!s || Math.abs(s) == 1 / 0) {
        n = digitsToString(x.d);
        e = x.e;
        if (s = (e - n.length + 1) % 3) n += s == 1 || s == -2 ? "0" : "00";
        s = mathpow(n, 1 / 3);
        e = mathfloor((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2));
        if (s == 1 / 0) {
          n = "5e" + e;
        } else {
          n = s.toExponential();
          n = n.slice(0, n.indexOf("e") + 1) + e;
        }
        r = new Ctor(n);
        r.s = x.s;
      } else {
        r = new Ctor(s.toString());
      }
      sd = (e = Ctor.precision) + 3;
      for (; ; ) {
        t = r;
        t3 = t.times(t).times(t);
        t3plusx = t3.plus(x);
        r = divide(t3plusx.plus(x).times(t), t3plusx.plus(t3), sd + 2, 1);
        if (digitsToString(t.d).slice(0, sd) === (n = digitsToString(r.d)).slice(0, sd)) {
          n = n.slice(sd - 3, sd + 1);
          if (n == "9999" || !rep && n == "4999") {
            if (!rep) {
              finalise(t, e + 1, 0);
              if (t.times(t).times(t).eq(x)) {
                r = t;
                break;
              }
            }
            sd += 4;
            rep = 1;
          } else {
            if (!+n || !+n.slice(1) && n.charAt(0) == "5") {
              finalise(r, e + 1, 1);
              m = !r.times(r).times(r).eq(x);
            }
            break;
          }
        }
      }
      external = true;
      return finalise(r, e, Ctor.rounding, m);
    };
    P.decimalPlaces = P.dp = function() {
      var w, d = this.d, n = NaN;
      if (d) {
        w = d.length - 1;
        n = (w - mathfloor(this.e / LOG_BASE)) * LOG_BASE;
        w = d[w];
        if (w) for (; w % 10 == 0; w /= 10) n--;
        if (n < 0) n = 0;
      }
      return n;
    };
    P.dividedBy = P.div = function(y) {
      return divide(this, new this.constructor(y));
    };
    P.dividedToIntegerBy = P.divToInt = function(y) {
      var x = this, Ctor = x.constructor;
      return finalise(divide(x, new Ctor(y), 0, 1, 1), Ctor.precision, Ctor.rounding);
    };
    P.equals = P.eq = function(y) {
      return this.cmp(y) === 0;
    };
    P.floor = function() {
      return finalise(new this.constructor(this), this.e + 1, 3);
    };
    P.greaterThan = P.gt = function(y) {
      return this.cmp(y) > 0;
    };
    P.greaterThanOrEqualTo = P.gte = function(y) {
      var k = this.cmp(y);
      return k == 1 || k === 0;
    };
    P.hyperbolicCosine = P.cosh = function() {
      var k, n, pr, rm, len, x = this, Ctor = x.constructor, one = new Ctor(1);
      if (!x.isFinite()) return new Ctor(x.s ? 1 / 0 : NaN);
      if (x.isZero()) return one;
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + Math.max(x.e, x.sd()) + 4;
      Ctor.rounding = 1;
      len = x.d.length;
      if (len < 32) {
        k = Math.ceil(len / 3);
        n = (1 / tinyPow(4, k)).toString();
      } else {
        k = 16;
        n = "2.3283064365386962890625e-10";
      }
      x = taylorSeries(Ctor, 1, x.times(n), new Ctor(1), true);
      var cosh2_x, i = k, d8 = new Ctor(8);
      for (; i--; ) {
        cosh2_x = x.times(x);
        x = one.minus(cosh2_x.times(d8.minus(cosh2_x.times(d8))));
      }
      return finalise(x, Ctor.precision = pr, Ctor.rounding = rm, true);
    };
    P.hyperbolicSine = P.sinh = function() {
      var k, pr, rm, len, x = this, Ctor = x.constructor;
      if (!x.isFinite() || x.isZero()) return new Ctor(x);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + Math.max(x.e, x.sd()) + 4;
      Ctor.rounding = 1;
      len = x.d.length;
      if (len < 3) {
        x = taylorSeries(Ctor, 2, x, x, true);
      } else {
        k = 1.4 * Math.sqrt(len);
        k = k > 16 ? 16 : k | 0;
        x = x.times(1 / tinyPow(5, k));
        x = taylorSeries(Ctor, 2, x, x, true);
        var sinh2_x, d5 = new Ctor(5), d16 = new Ctor(16), d20 = new Ctor(20);
        for (; k--; ) {
          sinh2_x = x.times(x);
          x = x.times(d5.plus(sinh2_x.times(d16.times(sinh2_x).plus(d20))));
        }
      }
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return finalise(x, pr, rm, true);
    };
    P.hyperbolicTangent = P.tanh = function() {
      var pr, rm, x = this, Ctor = x.constructor;
      if (!x.isFinite()) return new Ctor(x.s);
      if (x.isZero()) return new Ctor(x);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + 7;
      Ctor.rounding = 1;
      return divide(x.sinh(), x.cosh(), Ctor.precision = pr, Ctor.rounding = rm);
    };
    P.inverseCosine = P.acos = function() {
      var x = this, Ctor = x.constructor, k = x.abs().cmp(1), pr = Ctor.precision, rm = Ctor.rounding;
      if (k !== -1) {
        return k === 0 ? x.isNeg() ? getPi(Ctor, pr, rm) : new Ctor(0) : new Ctor(NaN);
      }
      if (x.isZero()) return getPi(Ctor, pr + 4, rm).times(0.5);
      Ctor.precision = pr + 6;
      Ctor.rounding = 1;
      x = new Ctor(1).minus(x).div(x.plus(1)).sqrt().atan();
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return x.times(2);
    };
    P.inverseHyperbolicCosine = P.acosh = function() {
      var pr, rm, x = this, Ctor = x.constructor;
      if (x.lte(1)) return new Ctor(x.eq(1) ? 0 : NaN);
      if (!x.isFinite()) return new Ctor(x);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + Math.max(Math.abs(x.e), x.sd()) + 4;
      Ctor.rounding = 1;
      external = false;
      x = x.times(x).minus(1).sqrt().plus(x);
      external = true;
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return x.ln();
    };
    P.inverseHyperbolicSine = P.asinh = function() {
      var pr, rm, x = this, Ctor = x.constructor;
      if (!x.isFinite() || x.isZero()) return new Ctor(x);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + 2 * Math.max(Math.abs(x.e), x.sd()) + 6;
      Ctor.rounding = 1;
      external = false;
      x = x.times(x).plus(1).sqrt().plus(x);
      external = true;
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return x.ln();
    };
    P.inverseHyperbolicTangent = P.atanh = function() {
      var pr, rm, wpr, xsd, x = this, Ctor = x.constructor;
      if (!x.isFinite()) return new Ctor(NaN);
      if (x.e >= 0) return new Ctor(x.abs().eq(1) ? x.s / 0 : x.isZero() ? x : NaN);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      xsd = x.sd();
      if (Math.max(xsd, pr) < 2 * -x.e - 1) return finalise(new Ctor(x), pr, rm, true);
      Ctor.precision = wpr = xsd - x.e;
      x = divide(x.plus(1), new Ctor(1).minus(x), wpr + pr, 1);
      Ctor.precision = pr + 4;
      Ctor.rounding = 1;
      x = x.ln();
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return x.times(0.5);
    };
    P.inverseSine = P.asin = function() {
      var halfPi, k, pr, rm, x = this, Ctor = x.constructor;
      if (x.isZero()) return new Ctor(x);
      k = x.abs().cmp(1);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      if (k !== -1) {
        if (k === 0) {
          halfPi = getPi(Ctor, pr + 4, rm).times(0.5);
          halfPi.s = x.s;
          return halfPi;
        }
        return new Ctor(NaN);
      }
      Ctor.precision = pr + 6;
      Ctor.rounding = 1;
      x = x.div(new Ctor(1).minus(x.times(x)).sqrt().plus(1)).atan();
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return x.times(2);
    };
    P.inverseTangent = P.atan = function() {
      var i, j, k, n, px, t, r, wpr, x2, x = this, Ctor = x.constructor, pr = Ctor.precision, rm = Ctor.rounding;
      if (!x.isFinite()) {
        if (!x.s) return new Ctor(NaN);
        if (pr + 4 <= PI_PRECISION) {
          r = getPi(Ctor, pr + 4, rm).times(0.5);
          r.s = x.s;
          return r;
        }
      } else if (x.isZero()) {
        return new Ctor(x);
      } else if (x.abs().eq(1) && pr + 4 <= PI_PRECISION) {
        r = getPi(Ctor, pr + 4, rm).times(0.25);
        r.s = x.s;
        return r;
      }
      Ctor.precision = wpr = pr + 10;
      Ctor.rounding = 1;
      k = Math.min(28, wpr / LOG_BASE + 2 | 0);
      for (i = k; i; --i) x = x.div(x.times(x).plus(1).sqrt().plus(1));
      external = false;
      j = Math.ceil(wpr / LOG_BASE);
      n = 1;
      x2 = x.times(x);
      r = new Ctor(x);
      px = x;
      for (; i !== -1; ) {
        px = px.times(x2);
        t = r.minus(px.div(n += 2));
        px = px.times(x2);
        r = t.plus(px.div(n += 2));
        if (r.d[j] !== void 0) for (i = j; r.d[i] === t.d[i] && i--; ) ;
      }
      if (k) r = r.times(2 << k - 1);
      external = true;
      return finalise(r, Ctor.precision = pr, Ctor.rounding = rm, true);
    };
    P.isFinite = function() {
      return !!this.d;
    };
    P.isInteger = P.isInt = function() {
      return !!this.d && mathfloor(this.e / LOG_BASE) > this.d.length - 2;
    };
    P.isNaN = function() {
      return !this.s;
    };
    P.isNegative = P.isNeg = function() {
      return this.s < 0;
    };
    P.isPositive = P.isPos = function() {
      return this.s > 0;
    };
    P.isZero = function() {
      return !!this.d && this.d[0] === 0;
    };
    P.lessThan = P.lt = function(y) {
      return this.cmp(y) < 0;
    };
    P.lessThanOrEqualTo = P.lte = function(y) {
      return this.cmp(y) < 1;
    };
    P.logarithm = P.log = function(base) {
      var isBase10, d, denominator, k, inf, num, sd, r, arg = this, Ctor = arg.constructor, pr = Ctor.precision, rm = Ctor.rounding, guard = 5;
      if (base == null) {
        base = new Ctor(10);
        isBase10 = true;
      } else {
        base = new Ctor(base);
        d = base.d;
        if (base.s < 0 || !d || !d[0] || base.eq(1)) return new Ctor(NaN);
        isBase10 = base.eq(10);
      }
      d = arg.d;
      if (arg.s < 0 || !d || !d[0] || arg.eq(1)) {
        return new Ctor(d && !d[0] ? -1 / 0 : arg.s != 1 ? NaN : d ? 0 : 1 / 0);
      }
      if (isBase10) {
        if (d.length > 1) {
          inf = true;
        } else {
          for (k = d[0]; k % 10 === 0; ) k /= 10;
          inf = k !== 1;
        }
      }
      external = false;
      sd = pr + guard;
      num = naturalLogarithm(arg, sd);
      denominator = isBase10 ? getLn10(Ctor, sd + 10) : naturalLogarithm(base, sd);
      r = divide(num, denominator, sd, 1);
      if (checkRoundingDigits(r.d, k = pr, rm)) {
        do {
          sd += 10;
          num = naturalLogarithm(arg, sd);
          denominator = isBase10 ? getLn10(Ctor, sd + 10) : naturalLogarithm(base, sd);
          r = divide(num, denominator, sd, 1);
          if (!inf) {
            if (+digitsToString(r.d).slice(k + 1, k + 15) + 1 == 1e14) {
              r = finalise(r, pr + 1, 0);
            }
            break;
          }
        } while (checkRoundingDigits(r.d, k += 10, rm));
      }
      external = true;
      return finalise(r, pr, rm);
    };
    P.minus = P.sub = function(y) {
      var d, e, i, j, k, len, pr, rm, xd, xe, xLTy, yd, x = this, Ctor = x.constructor;
      y = new Ctor(y);
      if (!x.d || !y.d) {
        if (!x.s || !y.s) y = new Ctor(NaN);
        else if (x.d) y.s = -y.s;
        else y = new Ctor(y.d || x.s !== y.s ? x : NaN);
        return y;
      }
      if (x.s != y.s) {
        y.s = -y.s;
        return x.plus(y);
      }
      xd = x.d;
      yd = y.d;
      pr = Ctor.precision;
      rm = Ctor.rounding;
      if (!xd[0] || !yd[0]) {
        if (yd[0]) y.s = -y.s;
        else if (xd[0]) y = new Ctor(x);
        else return new Ctor(rm === 3 ? -0 : 0);
        return external ? finalise(y, pr, rm) : y;
      }
      e = mathfloor(y.e / LOG_BASE);
      xe = mathfloor(x.e / LOG_BASE);
      xd = xd.slice();
      k = xe - e;
      if (k) {
        xLTy = k < 0;
        if (xLTy) {
          d = xd;
          k = -k;
          len = yd.length;
        } else {
          d = yd;
          e = xe;
          len = xd.length;
        }
        i = Math.max(Math.ceil(pr / LOG_BASE), len) + 2;
        if (k > i) {
          k = i;
          d.length = 1;
        }
        d.reverse();
        for (i = k; i--; ) d.push(0);
        d.reverse();
      } else {
        i = xd.length;
        len = yd.length;
        xLTy = i < len;
        if (xLTy) len = i;
        for (i = 0; i < len; i++) {
          if (xd[i] != yd[i]) {
            xLTy = xd[i] < yd[i];
            break;
          }
        }
        k = 0;
      }
      if (xLTy) {
        d = xd;
        xd = yd;
        yd = d;
        y.s = -y.s;
      }
      len = xd.length;
      for (i = yd.length - len; i > 0; --i) xd[len++] = 0;
      for (i = yd.length; i > k; ) {
        if (xd[--i] < yd[i]) {
          for (j = i; j && xd[--j] === 0; ) xd[j] = BASE - 1;
          --xd[j];
          xd[i] += BASE;
        }
        xd[i] -= yd[i];
      }
      for (; xd[--len] === 0; ) xd.pop();
      for (; xd[0] === 0; xd.shift()) --e;
      if (!xd[0]) return new Ctor(rm === 3 ? -0 : 0);
      y.d = xd;
      y.e = getBase10Exponent(xd, e);
      return external ? finalise(y, pr, rm) : y;
    };
    P.modulo = P.mod = function(y) {
      var q, x = this, Ctor = x.constructor;
      y = new Ctor(y);
      if (!x.d || !y.s || y.d && !y.d[0]) return new Ctor(NaN);
      if (!y.d || x.d && !x.d[0]) {
        return finalise(new Ctor(x), Ctor.precision, Ctor.rounding);
      }
      external = false;
      if (Ctor.modulo == 9) {
        q = divide(x, y.abs(), 0, 3, 1);
        q.s *= y.s;
      } else {
        q = divide(x, y, 0, Ctor.modulo, 1);
      }
      q = q.times(y);
      external = true;
      return x.minus(q);
    };
    P.naturalExponential = P.exp = function() {
      return naturalExponential(this);
    };
    P.naturalLogarithm = P.ln = function() {
      return naturalLogarithm(this);
    };
    P.negated = P.neg = function() {
      var x = new this.constructor(this);
      x.s = -x.s;
      return finalise(x);
    };
    P.plus = P.add = function(y) {
      var carry, d, e, i, k, len, pr, rm, xd, yd, x = this, Ctor = x.constructor;
      y = new Ctor(y);
      if (!x.d || !y.d) {
        if (!x.s || !y.s) y = new Ctor(NaN);
        else if (!x.d) y = new Ctor(y.d || x.s === y.s ? x : NaN);
        return y;
      }
      if (x.s != y.s) {
        y.s = -y.s;
        return x.minus(y);
      }
      xd = x.d;
      yd = y.d;
      pr = Ctor.precision;
      rm = Ctor.rounding;
      if (!xd[0] || !yd[0]) {
        if (!yd[0]) y = new Ctor(x);
        return external ? finalise(y, pr, rm) : y;
      }
      k = mathfloor(x.e / LOG_BASE);
      e = mathfloor(y.e / LOG_BASE);
      xd = xd.slice();
      i = k - e;
      if (i) {
        if (i < 0) {
          d = xd;
          i = -i;
          len = yd.length;
        } else {
          d = yd;
          e = k;
          len = xd.length;
        }
        k = Math.ceil(pr / LOG_BASE);
        len = k > len ? k + 1 : len + 1;
        if (i > len) {
          i = len;
          d.length = 1;
        }
        d.reverse();
        for (; i--; ) d.push(0);
        d.reverse();
      }
      len = xd.length;
      i = yd.length;
      if (len - i < 0) {
        i = len;
        d = yd;
        yd = xd;
        xd = d;
      }
      for (carry = 0; i; ) {
        carry = (xd[--i] = xd[i] + yd[i] + carry) / BASE | 0;
        xd[i] %= BASE;
      }
      if (carry) {
        xd.unshift(carry);
        ++e;
      }
      for (len = xd.length; xd[--len] == 0; ) xd.pop();
      y.d = xd;
      y.e = getBase10Exponent(xd, e);
      return external ? finalise(y, pr, rm) : y;
    };
    P.precision = P.sd = function(z) {
      var k, x = this;
      if (z !== void 0 && z !== !!z && z !== 1 && z !== 0) throw Error(invalidArgument + z);
      if (x.d) {
        k = getPrecision(x.d);
        if (z && x.e + 1 > k) k = x.e + 1;
      } else {
        k = NaN;
      }
      return k;
    };
    P.round = function() {
      var x = this, Ctor = x.constructor;
      return finalise(new Ctor(x), x.e + 1, Ctor.rounding);
    };
    P.sine = P.sin = function() {
      var pr, rm, x = this, Ctor = x.constructor;
      if (!x.isFinite()) return new Ctor(NaN);
      if (x.isZero()) return new Ctor(x);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + Math.max(x.e, x.sd()) + LOG_BASE;
      Ctor.rounding = 1;
      x = sine(Ctor, toLessThanHalfPi(Ctor, x));
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return finalise(quadrant > 2 ? x.neg() : x, pr, rm, true);
    };
    P.squareRoot = P.sqrt = function() {
      var m, n, sd, r, rep, t, x = this, d = x.d, e = x.e, s = x.s, Ctor = x.constructor;
      if (s !== 1 || !d || !d[0]) {
        return new Ctor(!s || s < 0 && (!d || d[0]) ? NaN : d ? x : 1 / 0);
      }
      external = false;
      s = Math.sqrt(+x);
      if (s == 0 || s == 1 / 0) {
        n = digitsToString(d);
        if ((n.length + e) % 2 == 0) n += "0";
        s = Math.sqrt(n);
        e = mathfloor((e + 1) / 2) - (e < 0 || e % 2);
        if (s == 1 / 0) {
          n = "5e" + e;
        } else {
          n = s.toExponential();
          n = n.slice(0, n.indexOf("e") + 1) + e;
        }
        r = new Ctor(n);
      } else {
        r = new Ctor(s.toString());
      }
      sd = (e = Ctor.precision) + 3;
      for (; ; ) {
        t = r;
        r = t.plus(divide(x, t, sd + 2, 1)).times(0.5);
        if (digitsToString(t.d).slice(0, sd) === (n = digitsToString(r.d)).slice(0, sd)) {
          n = n.slice(sd - 3, sd + 1);
          if (n == "9999" || !rep && n == "4999") {
            if (!rep) {
              finalise(t, e + 1, 0);
              if (t.times(t).eq(x)) {
                r = t;
                break;
              }
            }
            sd += 4;
            rep = 1;
          } else {
            if (!+n || !+n.slice(1) && n.charAt(0) == "5") {
              finalise(r, e + 1, 1);
              m = !r.times(r).eq(x);
            }
            break;
          }
        }
      }
      external = true;
      return finalise(r, e, Ctor.rounding, m);
    };
    P.tangent = P.tan = function() {
      var pr, rm, x = this, Ctor = x.constructor;
      if (!x.isFinite()) return new Ctor(NaN);
      if (x.isZero()) return new Ctor(x);
      pr = Ctor.precision;
      rm = Ctor.rounding;
      Ctor.precision = pr + 10;
      Ctor.rounding = 1;
      x = x.sin();
      x.s = 1;
      x = divide(x, new Ctor(1).minus(x.times(x)).sqrt(), pr + 10, 0);
      Ctor.precision = pr;
      Ctor.rounding = rm;
      return finalise(quadrant == 2 || quadrant == 4 ? x.neg() : x, pr, rm, true);
    };
    P.times = P.mul = function(y) {
      var carry, e, i, k, r, rL, t, xdL, ydL, x = this, Ctor = x.constructor, xd = x.d, yd = (y = new Ctor(y)).d;
      y.s *= x.s;
      if (!xd || !xd[0] || !yd || !yd[0]) {
        return new Ctor(!y.s || xd && !xd[0] && !yd || yd && !yd[0] && !xd ? NaN : !xd || !yd ? y.s / 0 : y.s * 0);
      }
      e = mathfloor(x.e / LOG_BASE) + mathfloor(y.e / LOG_BASE);
      xdL = xd.length;
      ydL = yd.length;
      if (xdL < ydL) {
        r = xd;
        xd = yd;
        yd = r;
        rL = xdL;
        xdL = ydL;
        ydL = rL;
      }
      r = [];
      rL = xdL + ydL;
      for (i = rL; i--; ) r.push(0);
      for (i = ydL; --i >= 0; ) {
        carry = 0;
        for (k = xdL + i; k > i; ) {
          t = r[k] + yd[i] * xd[k - i - 1] + carry;
          r[k--] = t % BASE | 0;
          carry = t / BASE | 0;
        }
        r[k] = (r[k] + carry) % BASE | 0;
      }
      for (; !r[--rL]; ) r.pop();
      if (carry) ++e;
      else r.shift();
      y.d = r;
      y.e = getBase10Exponent(r, e);
      return external ? finalise(y, Ctor.precision, Ctor.rounding) : y;
    };
    P.toBinary = function(sd, rm) {
      return toStringBinary(this, 2, sd, rm);
    };
    P.toDecimalPlaces = P.toDP = function(dp, rm) {
      var x = this, Ctor = x.constructor;
      x = new Ctor(x);
      if (dp === void 0) return x;
      checkInt32(dp, 0, MAX_DIGITS);
      if (rm === void 0) rm = Ctor.rounding;
      else checkInt32(rm, 0, 8);
      return finalise(x, dp + x.e + 1, rm);
    };
    P.toExponential = function(dp, rm) {
      var str, x = this, Ctor = x.constructor;
      if (dp === void 0) {
        str = finiteToString(x, true);
      } else {
        checkInt32(dp, 0, MAX_DIGITS);
        if (rm === void 0) rm = Ctor.rounding;
        else checkInt32(rm, 0, 8);
        x = finalise(new Ctor(x), dp + 1, rm);
        str = finiteToString(x, true, dp + 1);
      }
      return x.isNeg() && !x.isZero() ? "-" + str : str;
    };
    P.toFixed = function(dp, rm) {
      var str, y, x = this, Ctor = x.constructor;
      if (dp === void 0) {
        str = finiteToString(x);
      } else {
        checkInt32(dp, 0, MAX_DIGITS);
        if (rm === void 0) rm = Ctor.rounding;
        else checkInt32(rm, 0, 8);
        y = finalise(new Ctor(x), dp + x.e + 1, rm);
        str = finiteToString(y, false, dp + y.e + 1);
      }
      return x.isNeg() && !x.isZero() ? "-" + str : str;
    };
    P.toFraction = function(maxD) {
      var d, d0, d1, d2, e, k, n, n0, n1, pr, q, r, x = this, xd = x.d, Ctor = x.constructor;
      if (!xd) return new Ctor(x);
      n1 = d0 = new Ctor(1);
      d1 = n0 = new Ctor(0);
      d = new Ctor(d1);
      e = d.e = getPrecision(xd) - x.e - 1;
      k = e % LOG_BASE;
      d.d[0] = mathpow(10, k < 0 ? LOG_BASE + k : k);
      if (maxD == null) {
        maxD = e > 0 ? d : n1;
      } else {
        n = new Ctor(maxD);
        if (!n.isInt() || n.lt(n1)) throw Error(invalidArgument + n);
        maxD = n.gt(d) ? e > 0 ? d : n1 : n;
      }
      external = false;
      n = new Ctor(digitsToString(xd));
      pr = Ctor.precision;
      Ctor.precision = e = xd.length * LOG_BASE * 2;
      for (; ; ) {
        q = divide(n, d, 0, 1, 1);
        d2 = d0.plus(q.times(d1));
        if (d2.cmp(maxD) == 1) break;
        d0 = d1;
        d1 = d2;
        d2 = n1;
        n1 = n0.plus(q.times(d2));
        n0 = d2;
        d2 = d;
        d = n.minus(q.times(d2));
        n = d2;
      }
      d2 = divide(maxD.minus(d0), d1, 0, 1, 1);
      n0 = n0.plus(d2.times(n1));
      d0 = d0.plus(d2.times(d1));
      n0.s = n1.s = x.s;
      r = divide(n1, d1, e, 1).minus(x).abs().cmp(divide(n0, d0, e, 1).minus(x).abs()) < 1 ? [n1, d1] : [n0, d0];
      Ctor.precision = pr;
      external = true;
      return r;
    };
    P.toHexadecimal = P.toHex = function(sd, rm) {
      return toStringBinary(this, 16, sd, rm);
    };
    P.toNearest = function(y, rm) {
      var x = this, Ctor = x.constructor;
      x = new Ctor(x);
      if (y == null) {
        if (!x.d) return x;
        y = new Ctor(1);
        rm = Ctor.rounding;
      } else {
        y = new Ctor(y);
        if (rm === void 0) {
          rm = Ctor.rounding;
        } else {
          checkInt32(rm, 0, 8);
        }
        if (!x.d) return y.s ? x : y;
        if (!y.d) {
          if (y.s) y.s = x.s;
          return y;
        }
      }
      if (y.d[0]) {
        external = false;
        x = divide(x, y, 0, rm, 1).times(y);
        external = true;
        finalise(x);
      } else {
        y.s = x.s;
        x = y;
      }
      return x;
    };
    P.toNumber = function() {
      return +this;
    };
    P.toOctal = function(sd, rm) {
      return toStringBinary(this, 8, sd, rm);
    };
    P.toPower = P.pow = function(y) {
      var e, k, pr, r, rm, s, x = this, Ctor = x.constructor, yn = +(y = new Ctor(y));
      if (!x.d || !y.d || !x.d[0] || !y.d[0]) return new Ctor(mathpow(+x, yn));
      x = new Ctor(x);
      if (x.eq(1)) return x;
      pr = Ctor.precision;
      rm = Ctor.rounding;
      if (y.eq(1)) return finalise(x, pr, rm);
      e = mathfloor(y.e / LOG_BASE);
      if (e >= y.d.length - 1 && (k = yn < 0 ? -yn : yn) <= MAX_SAFE_INTEGER) {
        r = intPow(Ctor, x, k, pr);
        return y.s < 0 ? new Ctor(1).div(r) : finalise(r, pr, rm);
      }
      s = x.s;
      if (s < 0) {
        if (e < y.d.length - 1) return new Ctor(NaN);
        if ((y.d[e] & 1) == 0) s = 1;
        if (x.e == 0 && x.d[0] == 1 && x.d.length == 1) {
          x.s = s;
          return x;
        }
      }
      k = mathpow(+x, yn);
      e = k == 0 || !isFinite(k) ? mathfloor(yn * (Math.log("0." + digitsToString(x.d)) / Math.LN10 + x.e + 1)) : new Ctor(k + "").e;
      if (e > Ctor.maxE + 1 || e < Ctor.minE - 1) return new Ctor(e > 0 ? s / 0 : 0);
      external = false;
      Ctor.rounding = x.s = 1;
      k = Math.min(12, (e + "").length);
      r = naturalExponential(y.times(naturalLogarithm(x, pr + k)), pr);
      if (r.d) {
        r = finalise(r, pr + 5, 1);
        if (checkRoundingDigits(r.d, pr, rm)) {
          e = pr + 10;
          r = finalise(naturalExponential(y.times(naturalLogarithm(x, e + k)), e), e + 5, 1);
          if (+digitsToString(r.d).slice(pr + 1, pr + 15) + 1 == 1e14) {
            r = finalise(r, pr + 1, 0);
          }
        }
      }
      r.s = s;
      external = true;
      Ctor.rounding = rm;
      return finalise(r, pr, rm);
    };
    P.toPrecision = function(sd, rm) {
      var str, x = this, Ctor = x.constructor;
      if (sd === void 0) {
        str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
      } else {
        checkInt32(sd, 1, MAX_DIGITS);
        if (rm === void 0) rm = Ctor.rounding;
        else checkInt32(rm, 0, 8);
        x = finalise(new Ctor(x), sd, rm);
        str = finiteToString(x, sd <= x.e || x.e <= Ctor.toExpNeg, sd);
      }
      return x.isNeg() && !x.isZero() ? "-" + str : str;
    };
    P.toSignificantDigits = P.toSD = function(sd, rm) {
      var x = this, Ctor = x.constructor;
      if (sd === void 0) {
        sd = Ctor.precision;
        rm = Ctor.rounding;
      } else {
        checkInt32(sd, 1, MAX_DIGITS);
        if (rm === void 0) rm = Ctor.rounding;
        else checkInt32(rm, 0, 8);
      }
      return finalise(new Ctor(x), sd, rm);
    };
    P.toString = function() {
      var x = this, Ctor = x.constructor, str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
      return x.isNeg() && !x.isZero() ? "-" + str : str;
    };
    P.truncated = P.trunc = function() {
      return finalise(new this.constructor(this), this.e + 1, 1);
    };
    P.valueOf = P.toJSON = function() {
      var x = this, Ctor = x.constructor, str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
      return x.isNeg() ? "-" + str : str;
    };
    function digitsToString(d) {
      var i, k, ws, indexOfLastWord = d.length - 1, str = "", w = d[0];
      if (indexOfLastWord > 0) {
        str += w;
        for (i = 1; i < indexOfLastWord; i++) {
          ws = d[i] + "";
          k = LOG_BASE - ws.length;
          if (k) str += getZeroString(k);
          str += ws;
        }
        w = d[i];
        ws = w + "";
        k = LOG_BASE - ws.length;
        if (k) str += getZeroString(k);
      } else if (w === 0) {
        return "0";
      }
      for (; w % 10 === 0; ) w /= 10;
      return str + w;
    }
    __name(digitsToString, "digitsToString");
    function checkInt32(i, min2, max2) {
      if (i !== ~~i || i < min2 || i > max2) {
        throw Error(invalidArgument + i);
      }
    }
    __name(checkInt32, "checkInt32");
    function checkRoundingDigits(d, i, rm, repeating) {
      var di, k, r, rd;
      for (k = d[0]; k >= 10; k /= 10) --i;
      if (--i < 0) {
        i += LOG_BASE;
        di = 0;
      } else {
        di = Math.ceil((i + 1) / LOG_BASE);
        i %= LOG_BASE;
      }
      k = mathpow(10, LOG_BASE - i);
      rd = d[di] % k | 0;
      if (repeating == null) {
        if (i < 3) {
          if (i == 0) rd = rd / 100 | 0;
          else if (i == 1) rd = rd / 10 | 0;
          r = rm < 4 && rd == 99999 || rm > 3 && rd == 49999 || rd == 5e4 || rd == 0;
        } else {
          r = (rm < 4 && rd + 1 == k || rm > 3 && rd + 1 == k / 2) && (d[di + 1] / k / 100 | 0) == mathpow(10, i - 2) - 1 || (rd == k / 2 || rd == 0) && (d[di + 1] / k / 100 | 0) == 0;
        }
      } else {
        if (i < 4) {
          if (i == 0) rd = rd / 1e3 | 0;
          else if (i == 1) rd = rd / 100 | 0;
          else if (i == 2) rd = rd / 10 | 0;
          r = (repeating || rm < 4) && rd == 9999 || !repeating && rm > 3 && rd == 4999;
        } else {
          r = ((repeating || rm < 4) && rd + 1 == k || !repeating && rm > 3 && rd + 1 == k / 2) && (d[di + 1] / k / 1e3 | 0) == mathpow(10, i - 3) - 1;
        }
      }
      return r;
    }
    __name(checkRoundingDigits, "checkRoundingDigits");
    function convertBase(str, baseIn, baseOut) {
      var j, arr = [0], arrL, i = 0, strL = str.length;
      for (; i < strL; ) {
        for (arrL = arr.length; arrL--; ) arr[arrL] *= baseIn;
        arr[0] += NUMERALS.indexOf(str.charAt(i++));
        for (j = 0; j < arr.length; j++) {
          if (arr[j] > baseOut - 1) {
            if (arr[j + 1] === void 0) arr[j + 1] = 0;
            arr[j + 1] += arr[j] / baseOut | 0;
            arr[j] %= baseOut;
          }
        }
      }
      return arr.reverse();
    }
    __name(convertBase, "convertBase");
    function cosine(Ctor, x) {
      var k, len, y;
      if (x.isZero()) return x;
      len = x.d.length;
      if (len < 32) {
        k = Math.ceil(len / 3);
        y = (1 / tinyPow(4, k)).toString();
      } else {
        k = 16;
        y = "2.3283064365386962890625e-10";
      }
      Ctor.precision += k;
      x = taylorSeries(Ctor, 1, x.times(y), new Ctor(1));
      for (var i = k; i--; ) {
        var cos2x = x.times(x);
        x = cos2x.times(cos2x).minus(cos2x).times(8).plus(1);
      }
      Ctor.precision -= k;
      return x;
    }
    __name(cosine, "cosine");
    var divide = /* @__PURE__ */ (function() {
      function multiplyInteger(x, k, base) {
        var temp, carry = 0, i = x.length;
        for (x = x.slice(); i--; ) {
          temp = x[i] * k + carry;
          x[i] = temp % base | 0;
          carry = temp / base | 0;
        }
        if (carry) x.unshift(carry);
        return x;
      }
      __name(multiplyInteger, "multiplyInteger");
      function compare2(a, b, aL, bL) {
        var i, r;
        if (aL != bL) {
          r = aL > bL ? 1 : -1;
        } else {
          for (i = r = 0; i < aL; i++) {
            if (a[i] != b[i]) {
              r = a[i] > b[i] ? 1 : -1;
              break;
            }
          }
        }
        return r;
      }
      __name(compare2, "compare");
      function subtract(a, b, aL, base) {
        var i = 0;
        for (; aL--; ) {
          a[aL] -= i;
          i = a[aL] < b[aL] ? 1 : 0;
          a[aL] = i * base + a[aL] - b[aL];
        }
        for (; !a[0] && a.length > 1; ) a.shift();
      }
      __name(subtract, "subtract");
      return function(x, y, pr, rm, dp, base) {
        var cmp, e, i, k, logBase, more, prod, prodL, q, qd, rem, remL, rem0, sd, t, xi, xL, yd0, yL, yz, Ctor = x.constructor, sign2 = x.s == y.s ? 1 : -1, xd = x.d, yd = y.d;
        if (!xd || !xd[0] || !yd || !yd[0]) {
          return new Ctor(
            // Return NaN if either NaN, or both Infinity or 0.
            !x.s || !y.s || (xd ? yd && xd[0] == yd[0] : !yd) ? NaN : (
              // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
              xd && xd[0] == 0 || !yd ? sign2 * 0 : sign2 / 0
            )
          );
        }
        if (base) {
          logBase = 1;
          e = x.e - y.e;
        } else {
          base = BASE;
          logBase = LOG_BASE;
          e = mathfloor(x.e / logBase) - mathfloor(y.e / logBase);
        }
        yL = yd.length;
        xL = xd.length;
        q = new Ctor(sign2);
        qd = q.d = [];
        for (i = 0; yd[i] == (xd[i] || 0); i++) ;
        if (yd[i] > (xd[i] || 0)) e--;
        if (pr == null) {
          sd = pr = Ctor.precision;
          rm = Ctor.rounding;
        } else if (dp) {
          sd = pr + (x.e - y.e) + 1;
        } else {
          sd = pr;
        }
        if (sd < 0) {
          qd.push(1);
          more = true;
        } else {
          sd = sd / logBase + 2 | 0;
          i = 0;
          if (yL == 1) {
            k = 0;
            yd = yd[0];
            sd++;
            for (; (i < xL || k) && sd--; i++) {
              t = k * base + (xd[i] || 0);
              qd[i] = t / yd | 0;
              k = t % yd | 0;
            }
            more = k || i < xL;
          } else {
            k = base / (yd[0] + 1) | 0;
            if (k > 1) {
              yd = multiplyInteger(yd, k, base);
              xd = multiplyInteger(xd, k, base);
              yL = yd.length;
              xL = xd.length;
            }
            xi = yL;
            rem = xd.slice(0, yL);
            remL = rem.length;
            for (; remL < yL; ) rem[remL++] = 0;
            yz = yd.slice();
            yz.unshift(0);
            yd0 = yd[0];
            if (yd[1] >= base / 2) ++yd0;
            do {
              k = 0;
              cmp = compare2(yd, rem, yL, remL);
              if (cmp < 0) {
                rem0 = rem[0];
                if (yL != remL) rem0 = rem0 * base + (rem[1] || 0);
                k = rem0 / yd0 | 0;
                if (k > 1) {
                  if (k >= base) k = base - 1;
                  prod = multiplyInteger(yd, k, base);
                  prodL = prod.length;
                  remL = rem.length;
                  cmp = compare2(prod, rem, prodL, remL);
                  if (cmp == 1) {
                    k--;
                    subtract(prod, yL < prodL ? yz : yd, prodL, base);
                  }
                } else {
                  if (k == 0) cmp = k = 1;
                  prod = yd.slice();
                }
                prodL = prod.length;
                if (prodL < remL) prod.unshift(0);
                subtract(rem, prod, remL, base);
                if (cmp == -1) {
                  remL = rem.length;
                  cmp = compare2(yd, rem, yL, remL);
                  if (cmp < 1) {
                    k++;
                    subtract(rem, yL < remL ? yz : yd, remL, base);
                  }
                }
                remL = rem.length;
              } else if (cmp === 0) {
                k++;
                rem = [0];
              }
              qd[i++] = k;
              if (cmp && rem[0]) {
                rem[remL++] = xd[xi] || 0;
              } else {
                rem = [xd[xi]];
                remL = 1;
              }
            } while ((xi++ < xL || rem[0] !== void 0) && sd--);
            more = rem[0] !== void 0;
          }
          if (!qd[0]) qd.shift();
        }
        if (logBase == 1) {
          q.e = e;
          inexact = more;
        } else {
          for (i = 1, k = qd[0]; k >= 10; k /= 10) i++;
          q.e = i + e * logBase - 1;
          finalise(q, dp ? pr + q.e + 1 : pr, rm, more);
        }
        return q;
      };
    })();
    function finalise(x, sd, rm, isTruncated) {
      var digits, i, j, k, rd, roundUp, w, xd, xdi, Ctor = x.constructor;
      out: if (sd != null) {
        xd = x.d;
        if (!xd) return x;
        for (digits = 1, k = xd[0]; k >= 10; k /= 10) digits++;
        i = sd - digits;
        if (i < 0) {
          i += LOG_BASE;
          j = sd;
          w = xd[xdi = 0];
          rd = w / mathpow(10, digits - j - 1) % 10 | 0;
        } else {
          xdi = Math.ceil((i + 1) / LOG_BASE);
          k = xd.length;
          if (xdi >= k) {
            if (isTruncated) {
              for (; k++ <= xdi; ) xd.push(0);
              w = rd = 0;
              digits = 1;
              i %= LOG_BASE;
              j = i - LOG_BASE + 1;
            } else {
              break out;
            }
          } else {
            w = k = xd[xdi];
            for (digits = 1; k >= 10; k /= 10) digits++;
            i %= LOG_BASE;
            j = i - LOG_BASE + digits;
            rd = j < 0 ? 0 : w / mathpow(10, digits - j - 1) % 10 | 0;
          }
        }
        isTruncated = isTruncated || sd < 0 || xd[xdi + 1] !== void 0 || (j < 0 ? w : w % mathpow(10, digits - j - 1));
        roundUp = rm < 4 ? (rd || isTruncated) && (rm == 0 || rm == (x.s < 0 ? 3 : 2)) : rd > 5 || rd == 5 && (rm == 4 || isTruncated || rm == 6 && // Check whether the digit to the left of the rounding digit is odd.
        (i > 0 ? j > 0 ? w / mathpow(10, digits - j) : 0 : xd[xdi - 1]) % 10 & 1 || rm == (x.s < 0 ? 8 : 7));
        if (sd < 1 || !xd[0]) {
          xd.length = 0;
          if (roundUp) {
            sd -= x.e + 1;
            xd[0] = mathpow(10, (LOG_BASE - sd % LOG_BASE) % LOG_BASE);
            x.e = -sd || 0;
          } else {
            xd[0] = x.e = 0;
          }
          return x;
        }
        if (i == 0) {
          xd.length = xdi;
          k = 1;
          xdi--;
        } else {
          xd.length = xdi + 1;
          k = mathpow(10, LOG_BASE - i);
          xd[xdi] = j > 0 ? (w / mathpow(10, digits - j) % mathpow(10, j) | 0) * k : 0;
        }
        if (roundUp) {
          for (; ; ) {
            if (xdi == 0) {
              for (i = 1, j = xd[0]; j >= 10; j /= 10) i++;
              j = xd[0] += k;
              for (k = 1; j >= 10; j /= 10) k++;
              if (i != k) {
                x.e++;
                if (xd[0] == BASE) xd[0] = 1;
              }
              break;
            } else {
              xd[xdi] += k;
              if (xd[xdi] != BASE) break;
              xd[xdi--] = 0;
              k = 1;
            }
          }
        }
        for (i = xd.length; xd[--i] === 0; ) xd.pop();
      }
      if (external) {
        if (x.e > Ctor.maxE) {
          x.d = null;
          x.e = NaN;
        } else if (x.e < Ctor.minE) {
          x.e = 0;
          x.d = [0];
        }
      }
      return x;
    }
    __name(finalise, "finalise");
    function finiteToString(x, isExp, sd) {
      if (!x.isFinite()) return nonFiniteToString(x);
      var k, e = x.e, str = digitsToString(x.d), len = str.length;
      if (isExp) {
        if (sd && (k = sd - len) > 0) {
          str = str.charAt(0) + "." + str.slice(1) + getZeroString(k);
        } else if (len > 1) {
          str = str.charAt(0) + "." + str.slice(1);
        }
        str = str + (x.e < 0 ? "e" : "e+") + x.e;
      } else if (e < 0) {
        str = "0." + getZeroString(-e - 1) + str;
        if (sd && (k = sd - len) > 0) str += getZeroString(k);
      } else if (e >= len) {
        str += getZeroString(e + 1 - len);
        if (sd && (k = sd - e - 1) > 0) str = str + "." + getZeroString(k);
      } else {
        if ((k = e + 1) < len) str = str.slice(0, k) + "." + str.slice(k);
        if (sd && (k = sd - len) > 0) {
          if (e + 1 === len) str += ".";
          str += getZeroString(k);
        }
      }
      return str;
    }
    __name(finiteToString, "finiteToString");
    function getBase10Exponent(digits, e) {
      var w = digits[0];
      for (e *= LOG_BASE; w >= 10; w /= 10) e++;
      return e;
    }
    __name(getBase10Exponent, "getBase10Exponent");
    function getLn10(Ctor, sd, pr) {
      if (sd > LN10_PRECISION) {
        external = true;
        if (pr) Ctor.precision = pr;
        throw Error(precisionLimitExceeded);
      }
      return finalise(new Ctor(LN10), sd, 1, true);
    }
    __name(getLn10, "getLn10");
    function getPi(Ctor, sd, rm) {
      if (sd > PI_PRECISION) throw Error(precisionLimitExceeded);
      return finalise(new Ctor(PI), sd, rm, true);
    }
    __name(getPi, "getPi");
    function getPrecision(digits) {
      var w = digits.length - 1, len = w * LOG_BASE + 1;
      w = digits[w];
      if (w) {
        for (; w % 10 == 0; w /= 10) len--;
        for (w = digits[0]; w >= 10; w /= 10) len++;
      }
      return len;
    }
    __name(getPrecision, "getPrecision");
    function getZeroString(k) {
      var zs = "";
      for (; k--; ) zs += "0";
      return zs;
    }
    __name(getZeroString, "getZeroString");
    function intPow(Ctor, x, n, pr) {
      var isTruncated, r = new Ctor(1), k = Math.ceil(pr / LOG_BASE + 4);
      external = false;
      for (; ; ) {
        if (n % 2) {
          r = r.times(x);
          if (truncate(r.d, k)) isTruncated = true;
        }
        n = mathfloor(n / 2);
        if (n === 0) {
          n = r.d.length - 1;
          if (isTruncated && r.d[n] === 0) ++r.d[n];
          break;
        }
        x = x.times(x);
        truncate(x.d, k);
      }
      external = true;
      return r;
    }
    __name(intPow, "intPow");
    function isOdd(n) {
      return n.d[n.d.length - 1] & 1;
    }
    __name(isOdd, "isOdd");
    function maxOrMin(Ctor, args, n) {
      var k, y, x = new Ctor(args[0]), i = 0;
      for (; ++i < args.length; ) {
        y = new Ctor(args[i]);
        if (!y.s) {
          x = y;
          break;
        }
        k = x.cmp(y);
        if (k === n || k === 0 && x.s === n) {
          x = y;
        }
      }
      return x;
    }
    __name(maxOrMin, "maxOrMin");
    function naturalExponential(x, sd) {
      var denominator, guard, j, pow2, sum2, t, wpr, rep = 0, i = 0, k = 0, Ctor = x.constructor, rm = Ctor.rounding, pr = Ctor.precision;
      if (!x.d || !x.d[0] || x.e > 17) {
        return new Ctor(x.d ? !x.d[0] ? 1 : x.s < 0 ? 0 : 1 / 0 : x.s ? x.s < 0 ? 0 : x : 0 / 0);
      }
      if (sd == null) {
        external = false;
        wpr = pr;
      } else {
        wpr = sd;
      }
      t = new Ctor(0.03125);
      while (x.e > -2) {
        x = x.times(t);
        k += 5;
      }
      guard = Math.log(mathpow(2, k)) / Math.LN10 * 2 + 5 | 0;
      wpr += guard;
      denominator = pow2 = sum2 = new Ctor(1);
      Ctor.precision = wpr;
      for (; ; ) {
        pow2 = finalise(pow2.times(x), wpr, 1);
        denominator = denominator.times(++i);
        t = sum2.plus(divide(pow2, denominator, wpr, 1));
        if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum2.d).slice(0, wpr)) {
          j = k;
          while (j--) sum2 = finalise(sum2.times(sum2), wpr, 1);
          if (sd == null) {
            if (rep < 3 && checkRoundingDigits(sum2.d, wpr - guard, rm, rep)) {
              Ctor.precision = wpr += 10;
              denominator = pow2 = t = new Ctor(1);
              i = 0;
              rep++;
            } else {
              return finalise(sum2, Ctor.precision = pr, rm, external = true);
            }
          } else {
            Ctor.precision = pr;
            return sum2;
          }
        }
        sum2 = t;
      }
    }
    __name(naturalExponential, "naturalExponential");
    function naturalLogarithm(y, sd) {
      var c, c0, denominator, e, numerator, rep, sum2, t, wpr, x1, x2, n = 1, guard = 10, x = y, xd = x.d, Ctor = x.constructor, rm = Ctor.rounding, pr = Ctor.precision;
      if (x.s < 0 || !xd || !xd[0] || !x.e && xd[0] == 1 && xd.length == 1) {
        return new Ctor(xd && !xd[0] ? -1 / 0 : x.s != 1 ? NaN : xd ? 0 : x);
      }
      if (sd == null) {
        external = false;
        wpr = pr;
      } else {
        wpr = sd;
      }
      Ctor.precision = wpr += guard;
      c = digitsToString(xd);
      c0 = c.charAt(0);
      if (Math.abs(e = x.e) < 15e14) {
        while (c0 < 7 && c0 != 1 || c0 == 1 && c.charAt(1) > 3) {
          x = x.times(y);
          c = digitsToString(x.d);
          c0 = c.charAt(0);
          n++;
        }
        e = x.e;
        if (c0 > 1) {
          x = new Ctor("0." + c);
          e++;
        } else {
          x = new Ctor(c0 + "." + c.slice(1));
        }
      } else {
        t = getLn10(Ctor, wpr + 2, pr).times(e + "");
        x = naturalLogarithm(new Ctor(c0 + "." + c.slice(1)), wpr - guard).plus(t);
        Ctor.precision = pr;
        return sd == null ? finalise(x, pr, rm, external = true) : x;
      }
      x1 = x;
      sum2 = numerator = x = divide(x.minus(1), x.plus(1), wpr, 1);
      x2 = finalise(x.times(x), wpr, 1);
      denominator = 3;
      for (; ; ) {
        numerator = finalise(numerator.times(x2), wpr, 1);
        t = sum2.plus(divide(numerator, new Ctor(denominator), wpr, 1));
        if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum2.d).slice(0, wpr)) {
          sum2 = sum2.times(2);
          if (e !== 0) sum2 = sum2.plus(getLn10(Ctor, wpr + 2, pr).times(e + ""));
          sum2 = divide(sum2, new Ctor(n), wpr, 1);
          if (sd == null) {
            if (checkRoundingDigits(sum2.d, wpr - guard, rm, rep)) {
              Ctor.precision = wpr += guard;
              t = numerator = x = divide(x1.minus(1), x1.plus(1), wpr, 1);
              x2 = finalise(x.times(x), wpr, 1);
              denominator = rep = 1;
            } else {
              return finalise(sum2, Ctor.precision = pr, rm, external = true);
            }
          } else {
            Ctor.precision = pr;
            return sum2;
          }
        }
        sum2 = t;
        denominator += 2;
      }
    }
    __name(naturalLogarithm, "naturalLogarithm");
    function nonFiniteToString(x) {
      return String(x.s * x.s / 0);
    }
    __name(nonFiniteToString, "nonFiniteToString");
    function parseDecimal(x, str) {
      var e, i, len;
      if ((e = str.indexOf(".")) > -1) str = str.replace(".", "");
      if ((i = str.search(/e/i)) > 0) {
        if (e < 0) e = i;
        e += +str.slice(i + 1);
        str = str.substring(0, i);
      } else if (e < 0) {
        e = str.length;
      }
      for (i = 0; str.charCodeAt(i) === 48; i++) ;
      for (len = str.length; str.charCodeAt(len - 1) === 48; --len) ;
      str = str.slice(i, len);
      if (str) {
        len -= i;
        x.e = e = e - i - 1;
        x.d = [];
        i = (e + 1) % LOG_BASE;
        if (e < 0) i += LOG_BASE;
        if (i < len) {
          if (i) x.d.push(+str.slice(0, i));
          for (len -= LOG_BASE; i < len; ) x.d.push(+str.slice(i, i += LOG_BASE));
          str = str.slice(i);
          i = LOG_BASE - str.length;
        } else {
          i -= len;
        }
        for (; i--; ) str += "0";
        x.d.push(+str);
        if (external) {
          if (x.e > x.constructor.maxE) {
            x.d = null;
            x.e = NaN;
          } else if (x.e < x.constructor.minE) {
            x.e = 0;
            x.d = [0];
          }
        }
      } else {
        x.e = 0;
        x.d = [0];
      }
      return x;
    }
    __name(parseDecimal, "parseDecimal");
    function parseOther(x, str) {
      var base, Ctor, divisor, i, isFloat, len, p, xd, xe;
      if (str.indexOf("_") > -1) {
        str = str.replace(/(\d)_(?=\d)/g, "$1");
        if (isDecimal.test(str)) return parseDecimal(x, str);
      } else if (str === "Infinity" || str === "NaN") {
        if (!+str) x.s = NaN;
        x.e = NaN;
        x.d = null;
        return x;
      }
      if (isHex.test(str)) {
        base = 16;
        str = str.toLowerCase();
      } else if (isBinary.test(str)) {
        base = 2;
      } else if (isOctal.test(str)) {
        base = 8;
      } else {
        throw Error(invalidArgument + str);
      }
      i = str.search(/p/i);
      if (i > 0) {
        p = +str.slice(i + 1);
        str = str.substring(2, i);
      } else {
        str = str.slice(2);
      }
      i = str.indexOf(".");
      isFloat = i >= 0;
      Ctor = x.constructor;
      if (isFloat) {
        str = str.replace(".", "");
        len = str.length;
        i = len - i;
        divisor = intPow(Ctor, new Ctor(base), i, i * 2);
      }
      xd = convertBase(str, base, BASE);
      xe = xd.length - 1;
      for (i = xe; xd[i] === 0; --i) xd.pop();
      if (i < 0) return new Ctor(x.s * 0);
      x.e = getBase10Exponent(xd, xe);
      x.d = xd;
      external = false;
      if (isFloat) x = divide(x, divisor, len * 4);
      if (p) x = x.times(Math.abs(p) < 54 ? mathpow(2, p) : Decimal2.pow(2, p));
      external = true;
      return x;
    }
    __name(parseOther, "parseOther");
    function sine(Ctor, x) {
      var k, len = x.d.length;
      if (len < 3) {
        return x.isZero() ? x : taylorSeries(Ctor, 2, x, x);
      }
      k = 1.4 * Math.sqrt(len);
      k = k > 16 ? 16 : k | 0;
      x = x.times(1 / tinyPow(5, k));
      x = taylorSeries(Ctor, 2, x, x);
      var sin2_x, d5 = new Ctor(5), d16 = new Ctor(16), d20 = new Ctor(20);
      for (; k--; ) {
        sin2_x = x.times(x);
        x = x.times(d5.plus(sin2_x.times(d16.times(sin2_x).minus(d20))));
      }
      return x;
    }
    __name(sine, "sine");
    function taylorSeries(Ctor, n, x, y, isHyperbolic) {
      var j, t, u, x2, i = 1, pr = Ctor.precision, k = Math.ceil(pr / LOG_BASE);
      external = false;
      x2 = x.times(x);
      u = new Ctor(y);
      for (; ; ) {
        t = divide(u.times(x2), new Ctor(n++ * n++), pr, 1);
        u = isHyperbolic ? y.plus(t) : y.minus(t);
        y = divide(t.times(x2), new Ctor(n++ * n++), pr, 1);
        t = u.plus(y);
        if (t.d[k] !== void 0) {
          for (j = k; t.d[j] === u.d[j] && j--; ) ;
          if (j == -1) break;
        }
        j = u;
        u = y;
        y = t;
        t = j;
        i++;
      }
      external = true;
      t.d.length = k + 1;
      return t;
    }
    __name(taylorSeries, "taylorSeries");
    function tinyPow(b, e) {
      var n = b;
      while (--e) n *= b;
      return n;
    }
    __name(tinyPow, "tinyPow");
    function toLessThanHalfPi(Ctor, x) {
      var t, isNeg = x.s < 0, pi = getPi(Ctor, Ctor.precision, 1), halfPi = pi.times(0.5);
      x = x.abs();
      if (x.lte(halfPi)) {
        quadrant = isNeg ? 4 : 1;
        return x;
      }
      t = x.divToInt(pi);
      if (t.isZero()) {
        quadrant = isNeg ? 3 : 2;
      } else {
        x = x.minus(t.times(pi));
        if (x.lte(halfPi)) {
          quadrant = isOdd(t) ? isNeg ? 2 : 3 : isNeg ? 4 : 1;
          return x;
        }
        quadrant = isOdd(t) ? isNeg ? 1 : 4 : isNeg ? 3 : 2;
      }
      return x.minus(pi).abs();
    }
    __name(toLessThanHalfPi, "toLessThanHalfPi");
    function toStringBinary(x, baseOut, sd, rm) {
      var base, e, i, k, len, roundUp, str, xd, y, Ctor = x.constructor, isExp = sd !== void 0;
      if (isExp) {
        checkInt32(sd, 1, MAX_DIGITS);
        if (rm === void 0) rm = Ctor.rounding;
        else checkInt32(rm, 0, 8);
      } else {
        sd = Ctor.precision;
        rm = Ctor.rounding;
      }
      if (!x.isFinite()) {
        str = nonFiniteToString(x);
      } else {
        str = finiteToString(x);
        i = str.indexOf(".");
        if (isExp) {
          base = 2;
          if (baseOut == 16) {
            sd = sd * 4 - 3;
          } else if (baseOut == 8) {
            sd = sd * 3 - 2;
          }
        } else {
          base = baseOut;
        }
        if (i >= 0) {
          str = str.replace(".", "");
          y = new Ctor(1);
          y.e = str.length - i;
          y.d = convertBase(finiteToString(y), 10, base);
          y.e = y.d.length;
        }
        xd = convertBase(str, 10, base);
        e = len = xd.length;
        for (; xd[--len] == 0; ) xd.pop();
        if (!xd[0]) {
          str = isExp ? "0p+0" : "0";
        } else {
          if (i < 0) {
            e--;
          } else {
            x = new Ctor(x);
            x.d = xd;
            x.e = e;
            x = divide(x, y, sd, rm, 0, base);
            xd = x.d;
            e = x.e;
            roundUp = inexact;
          }
          i = xd[sd];
          k = base / 2;
          roundUp = roundUp || xd[sd + 1] !== void 0;
          roundUp = rm < 4 ? (i !== void 0 || roundUp) && (rm === 0 || rm === (x.s < 0 ? 3 : 2)) : i > k || i === k && (rm === 4 || roundUp || rm === 6 && xd[sd - 1] & 1 || rm === (x.s < 0 ? 8 : 7));
          xd.length = sd;
          if (roundUp) {
            for (; ++xd[--sd] > base - 1; ) {
              xd[sd] = 0;
              if (!sd) {
                ++e;
                xd.unshift(1);
              }
            }
          }
          for (len = xd.length; !xd[len - 1]; --len) ;
          for (i = 0, str = ""; i < len; i++) str += NUMERALS.charAt(xd[i]);
          if (isExp) {
            if (len > 1) {
              if (baseOut == 16 || baseOut == 8) {
                i = baseOut == 16 ? 4 : 3;
                for (--len; len % i; len++) str += "0";
                xd = convertBase(str, base, baseOut);
                for (len = xd.length; !xd[len - 1]; --len) ;
                for (i = 1, str = "1."; i < len; i++) str += NUMERALS.charAt(xd[i]);
              } else {
                str = str.charAt(0) + "." + str.slice(1);
              }
            }
            str = str + (e < 0 ? "p" : "p+") + e;
          } else if (e < 0) {
            for (; ++e; ) str = "0" + str;
            str = "0." + str;
          } else {
            if (++e > len) for (e -= len; e--; ) str += "0";
            else if (e < len) str = str.slice(0, e) + "." + str.slice(e);
          }
        }
        str = (baseOut == 16 ? "0x" : baseOut == 2 ? "0b" : baseOut == 8 ? "0o" : "") + str;
      }
      return x.s < 0 ? "-" + str : str;
    }
    __name(toStringBinary, "toStringBinary");
    function truncate(arr, len) {
      if (arr.length > len) {
        arr.length = len;
        return true;
      }
    }
    __name(truncate, "truncate");
    function abs(x) {
      return new this(x).abs();
    }
    __name(abs, "abs");
    function acos(x) {
      return new this(x).acos();
    }
    __name(acos, "acos");
    function acosh(x) {
      return new this(x).acosh();
    }
    __name(acosh, "acosh");
    function add(x, y) {
      return new this(x).plus(y);
    }
    __name(add, "add");
    function asin(x) {
      return new this(x).asin();
    }
    __name(asin, "asin");
    function asinh(x) {
      return new this(x).asinh();
    }
    __name(asinh, "asinh");
    function atan(x) {
      return new this(x).atan();
    }
    __name(atan, "atan");
    function atanh(x) {
      return new this(x).atanh();
    }
    __name(atanh, "atanh");
    function atan2(y, x) {
      y = new this(y);
      x = new this(x);
      var r, pr = this.precision, rm = this.rounding, wpr = pr + 4;
      if (!y.s || !x.s) {
        r = new this(NaN);
      } else if (!y.d && !x.d) {
        r = getPi(this, wpr, 1).times(x.s > 0 ? 0.25 : 0.75);
        r.s = y.s;
      } else if (!x.d || y.isZero()) {
        r = x.s < 0 ? getPi(this, pr, rm) : new this(0);
        r.s = y.s;
      } else if (!y.d || x.isZero()) {
        r = getPi(this, wpr, 1).times(0.5);
        r.s = y.s;
      } else if (x.s < 0) {
        this.precision = wpr;
        this.rounding = 1;
        r = this.atan(divide(y, x, wpr, 1));
        x = getPi(this, wpr, 1);
        this.precision = pr;
        this.rounding = rm;
        r = y.s < 0 ? r.minus(x) : r.plus(x);
      } else {
        r = this.atan(divide(y, x, wpr, 1));
      }
      return r;
    }
    __name(atan2, "atan2");
    function cbrt(x) {
      return new this(x).cbrt();
    }
    __name(cbrt, "cbrt");
    function ceil(x) {
      return finalise(x = new this(x), x.e + 1, 2);
    }
    __name(ceil, "ceil");
    function clamp(x, min2, max2) {
      return new this(x).clamp(min2, max2);
    }
    __name(clamp, "clamp");
    function config(obj) {
      if (!obj || typeof obj !== "object") throw Error(decimalError + "Object expected");
      var i, p, v, useDefaults = obj.defaults === true, ps = [
        "precision",
        1,
        MAX_DIGITS,
        "rounding",
        0,
        8,
        "toExpNeg",
        -EXP_LIMIT,
        0,
        "toExpPos",
        0,
        EXP_LIMIT,
        "maxE",
        0,
        EXP_LIMIT,
        "minE",
        -EXP_LIMIT,
        0,
        "modulo",
        0,
        9
      ];
      for (i = 0; i < ps.length; i += 3) {
        if (p = ps[i], useDefaults) this[p] = DEFAULTS[p];
        if ((v = obj[p]) !== void 0) {
          if (mathfloor(v) === v && v >= ps[i + 1] && v <= ps[i + 2]) this[p] = v;
          else throw Error(invalidArgument + p + ": " + v);
        }
      }
      if (p = "crypto", useDefaults) this[p] = DEFAULTS[p];
      if ((v = obj[p]) !== void 0) {
        if (v === true || v === false || v === 0 || v === 1) {
          if (v) {
            if (typeof crypto != "undefined" && crypto && (crypto.getRandomValues || crypto.randomBytes)) {
              this[p] = true;
            } else {
              throw Error(cryptoUnavailable);
            }
          } else {
            this[p] = false;
          }
        } else {
          throw Error(invalidArgument + p + ": " + v);
        }
      }
      return this;
    }
    __name(config, "config");
    function cos(x) {
      return new this(x).cos();
    }
    __name(cos, "cos");
    function cosh(x) {
      return new this(x).cosh();
    }
    __name(cosh, "cosh");
    function clone(obj) {
      var i, p, ps;
      function Decimal22(v) {
        var e, i2, t, x = this;
        if (!(x instanceof Decimal22)) return new Decimal22(v);
        x.constructor = Decimal22;
        if (isDecimalInstance(v)) {
          x.s = v.s;
          if (external) {
            if (!v.d || v.e > Decimal22.maxE) {
              x.e = NaN;
              x.d = null;
            } else if (v.e < Decimal22.minE) {
              x.e = 0;
              x.d = [0];
            } else {
              x.e = v.e;
              x.d = v.d.slice();
            }
          } else {
            x.e = v.e;
            x.d = v.d ? v.d.slice() : v.d;
          }
          return;
        }
        t = typeof v;
        if (t === "number") {
          if (v === 0) {
            x.s = 1 / v < 0 ? -1 : 1;
            x.e = 0;
            x.d = [0];
            return;
          }
          if (v < 0) {
            v = -v;
            x.s = -1;
          } else {
            x.s = 1;
          }
          if (v === ~~v && v < 1e7) {
            for (e = 0, i2 = v; i2 >= 10; i2 /= 10) e++;
            if (external) {
              if (e > Decimal22.maxE) {
                x.e = NaN;
                x.d = null;
              } else if (e < Decimal22.minE) {
                x.e = 0;
                x.d = [0];
              } else {
                x.e = e;
                x.d = [v];
              }
            } else {
              x.e = e;
              x.d = [v];
            }
            return;
          }
          if (v * 0 !== 0) {
            if (!v) x.s = NaN;
            x.e = NaN;
            x.d = null;
            return;
          }
          return parseDecimal(x, v.toString());
        }
        if (t === "string") {
          if ((i2 = v.charCodeAt(0)) === 45) {
            v = v.slice(1);
            x.s = -1;
          } else {
            if (i2 === 43) v = v.slice(1);
            x.s = 1;
          }
          return isDecimal.test(v) ? parseDecimal(x, v) : parseOther(x, v);
        }
        if (t === "bigint") {
          if (v < 0) {
            v = -v;
            x.s = -1;
          } else {
            x.s = 1;
          }
          return parseDecimal(x, v.toString());
        }
        throw Error(invalidArgument + v);
      }
      __name(Decimal22, "Decimal2");
      Decimal22.prototype = P;
      Decimal22.ROUND_UP = 0;
      Decimal22.ROUND_DOWN = 1;
      Decimal22.ROUND_CEIL = 2;
      Decimal22.ROUND_FLOOR = 3;
      Decimal22.ROUND_HALF_UP = 4;
      Decimal22.ROUND_HALF_DOWN = 5;
      Decimal22.ROUND_HALF_EVEN = 6;
      Decimal22.ROUND_HALF_CEIL = 7;
      Decimal22.ROUND_HALF_FLOOR = 8;
      Decimal22.EUCLID = 9;
      Decimal22.config = Decimal22.set = config;
      Decimal22.clone = clone;
      Decimal22.isDecimal = isDecimalInstance;
      Decimal22.abs = abs;
      Decimal22.acos = acos;
      Decimal22.acosh = acosh;
      Decimal22.add = add;
      Decimal22.asin = asin;
      Decimal22.asinh = asinh;
      Decimal22.atan = atan;
      Decimal22.atanh = atanh;
      Decimal22.atan2 = atan2;
      Decimal22.cbrt = cbrt;
      Decimal22.ceil = ceil;
      Decimal22.clamp = clamp;
      Decimal22.cos = cos;
      Decimal22.cosh = cosh;
      Decimal22.div = div;
      Decimal22.exp = exp;
      Decimal22.floor = floor;
      Decimal22.hypot = hypot;
      Decimal22.ln = ln;
      Decimal22.log = log;
      Decimal22.log10 = log10;
      Decimal22.log2 = log2;
      Decimal22.max = max;
      Decimal22.min = min;
      Decimal22.mod = mod;
      Decimal22.mul = mul;
      Decimal22.pow = pow;
      Decimal22.random = random;
      Decimal22.round = round;
      Decimal22.sign = sign;
      Decimal22.sin = sin;
      Decimal22.sinh = sinh;
      Decimal22.sqrt = sqrt;
      Decimal22.sub = sub;
      Decimal22.sum = sum;
      Decimal22.tan = tan;
      Decimal22.tanh = tanh;
      Decimal22.trunc = trunc;
      if (obj === void 0) obj = {};
      if (obj) {
        if (obj.defaults !== true) {
          ps = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"];
          for (i = 0; i < ps.length; ) if (!obj.hasOwnProperty(p = ps[i++])) obj[p] = this[p];
        }
      }
      Decimal22.config(obj);
      return Decimal22;
    }
    __name(clone, "clone");
    function div(x, y) {
      return new this(x).div(y);
    }
    __name(div, "div");
    function exp(x) {
      return new this(x).exp();
    }
    __name(exp, "exp");
    function floor(x) {
      return finalise(x = new this(x), x.e + 1, 3);
    }
    __name(floor, "floor");
    function hypot() {
      var i, n, t = new this(0);
      external = false;
      for (i = 0; i < arguments.length; ) {
        n = new this(arguments[i++]);
        if (!n.d) {
          if (n.s) {
            external = true;
            return new this(1 / 0);
          }
          t = n;
        } else if (t.d) {
          t = t.plus(n.times(n));
        }
      }
      external = true;
      return t.sqrt();
    }
    __name(hypot, "hypot");
    function isDecimalInstance(obj) {
      return obj instanceof Decimal2 || obj && obj.toStringTag === tag || false;
    }
    __name(isDecimalInstance, "isDecimalInstance");
    function ln(x) {
      return new this(x).ln();
    }
    __name(ln, "ln");
    function log(x, y) {
      return new this(x).log(y);
    }
    __name(log, "log");
    function log2(x) {
      return new this(x).log(2);
    }
    __name(log2, "log2");
    function log10(x) {
      return new this(x).log(10);
    }
    __name(log10, "log10");
    function max() {
      return maxOrMin(this, arguments, -1);
    }
    __name(max, "max");
    function min() {
      return maxOrMin(this, arguments, 1);
    }
    __name(min, "min");
    function mod(x, y) {
      return new this(x).mod(y);
    }
    __name(mod, "mod");
    function mul(x, y) {
      return new this(x).mul(y);
    }
    __name(mul, "mul");
    function pow(x, y) {
      return new this(x).pow(y);
    }
    __name(pow, "pow");
    function random(sd) {
      var d, e, k, n, i = 0, r = new this(1), rd = [];
      if (sd === void 0) sd = this.precision;
      else checkInt32(sd, 1, MAX_DIGITS);
      k = Math.ceil(sd / LOG_BASE);
      if (!this.crypto) {
        for (; i < k; ) rd[i++] = Math.random() * 1e7 | 0;
      } else if (crypto.getRandomValues) {
        d = crypto.getRandomValues(new Uint32Array(k));
        for (; i < k; ) {
          n = d[i];
          if (n >= 429e7) {
            d[i] = crypto.getRandomValues(new Uint32Array(1))[0];
          } else {
            rd[i++] = n % 1e7;
          }
        }
      } else if (crypto.randomBytes) {
        d = crypto.randomBytes(k *= 4);
        for (; i < k; ) {
          n = d[i] + (d[i + 1] << 8) + (d[i + 2] << 16) + ((d[i + 3] & 127) << 24);
          if (n >= 214e7) {
            crypto.randomBytes(4).copy(d, i);
          } else {
            rd.push(n % 1e7);
            i += 4;
          }
        }
        i = k / 4;
      } else {
        throw Error(cryptoUnavailable);
      }
      k = rd[--i];
      sd %= LOG_BASE;
      if (k && sd) {
        n = mathpow(10, LOG_BASE - sd);
        rd[i] = (k / n | 0) * n;
      }
      for (; rd[i] === 0; i--) rd.pop();
      if (i < 0) {
        e = 0;
        rd = [0];
      } else {
        e = -1;
        for (; rd[0] === 0; e -= LOG_BASE) rd.shift();
        for (k = 1, n = rd[0]; n >= 10; n /= 10) k++;
        if (k < LOG_BASE) e -= LOG_BASE - k;
      }
      r.e = e;
      r.d = rd;
      return r;
    }
    __name(random, "random");
    function round(x) {
      return finalise(x = new this(x), x.e + 1, this.rounding);
    }
    __name(round, "round");
    function sign(x) {
      x = new this(x);
      return x.d ? x.d[0] ? x.s : 0 * x.s : x.s || NaN;
    }
    __name(sign, "sign");
    function sin(x) {
      return new this(x).sin();
    }
    __name(sin, "sin");
    function sinh(x) {
      return new this(x).sinh();
    }
    __name(sinh, "sinh");
    function sqrt(x) {
      return new this(x).sqrt();
    }
    __name(sqrt, "sqrt");
    function sub(x, y) {
      return new this(x).sub(y);
    }
    __name(sub, "sub");
    function sum() {
      var i = 0, args = arguments, x = new this(args[i]);
      external = false;
      for (; x.s && ++i < args.length; ) x = x.plus(args[i]);
      external = true;
      return finalise(x, this.precision, this.rounding);
    }
    __name(sum, "sum");
    function tan(x) {
      return new this(x).tan();
    }
    __name(tan, "tan");
    function tanh(x) {
      return new this(x).tanh();
    }
    __name(tanh, "tanh");
    function trunc(x) {
      return finalise(x = new this(x), x.e + 1, 1);
    }
    __name(trunc, "trunc");
    P[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = P.toString;
    P[Symbol.toStringTag] = "Decimal";
    var Decimal2 = P.constructor = clone(DEFAULTS);
    LN10 = new Decimal2(LN10);
    PI = new Decimal2(PI);
    var Sql2 = class _Sql {
      static {
        __name(this, "_Sql");
      }
      constructor(rawStrings, rawValues) {
        if (rawStrings.length - 1 !== rawValues.length) {
          if (rawStrings.length === 0) {
            throw new TypeError("Expected at least 1 string");
          }
          throw new TypeError(`Expected ${rawStrings.length} strings to have ${rawStrings.length - 1} values`);
        }
        const valuesLength = rawValues.reduce((len, value) => len + (value instanceof _Sql ? value.values.length : 1), 0);
        this.values = new Array(valuesLength);
        this.strings = new Array(valuesLength + 1);
        this.strings[0] = rawStrings[0];
        let i = 0, pos = 0;
        while (i < rawValues.length) {
          const child = rawValues[i++];
          const rawString = rawStrings[i];
          if (child instanceof _Sql) {
            this.strings[pos] += child.strings[0];
            let childIndex = 0;
            while (childIndex < child.values.length) {
              this.values[pos++] = child.values[childIndex++];
              this.strings[pos] = child.strings[childIndex];
            }
            this.strings[pos] += rawString;
          } else {
            this.values[pos++] = child;
            this.strings[pos] = rawString;
          }
        }
      }
      get sql() {
        const len = this.strings.length;
        let i = 1;
        let value = this.strings[0];
        while (i < len)
          value += `?${this.strings[i++]}`;
        return value;
      }
      get statement() {
        const len = this.strings.length;
        let i = 1;
        let value = this.strings[0];
        while (i < len)
          value += `:${i}${this.strings[i++]}`;
        return value;
      }
      get text() {
        const len = this.strings.length;
        let i = 1;
        let value = this.strings[0];
        while (i < len)
          value += `$${i}${this.strings[i++]}`;
        return value;
      }
      inspect() {
        return {
          sql: this.sql,
          statement: this.statement,
          text: this.text,
          values: this.values
        };
      }
    };
    function join2(values, separator = ",", prefix = "", suffix = "") {
      if (values.length === 0) {
        throw new TypeError("Expected `join([])` to be called with an array of multiple elements, but got an empty array");
      }
      return new Sql2([prefix, ...Array(values.length - 1).fill(separator), suffix], values);
    }
    __name(join2, "join");
    function raw2(value) {
      return new Sql2([value], []);
    }
    __name(raw2, "raw");
    var empty2 = raw2("");
    function sql(strings, ...values) {
      return new Sql2(strings, values);
    }
    __name(sql, "sql");
  }
});

// node_modules/@prisma/client/runtime/wasm-compiler-edge.js
var require_wasm_compiler_edge = __commonJS({
  "node_modules/@prisma/client/runtime/wasm-compiler-edge.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var Wl = Object.create;
    var Qr = Object.defineProperty;
    var Kl = Object.getOwnPropertyDescriptor;
    var Xl = Object.getOwnPropertyNames;
    var Zl = Object.getPrototypeOf;
    var Yl = Object.prototype.hasOwnProperty;
    var We = /* @__PURE__ */ __name((t, e) => () => (t && (e = t(t = 0)), e), "We");
    var Nt = /* @__PURE__ */ __name((t, e) => () => (e || t((e = { exports: {} }).exports, e), e.exports), "Nt");
    var Dt = /* @__PURE__ */ __name((t, e) => {
      for (var r in e) Qr(t, r, { get: e[r], enumerable: true });
    }, "Dt");
    var ko = /* @__PURE__ */ __name((t, e, r, n) => {
      if (e && typeof e == "object" || typeof e == "function") for (let i of Xl(e)) !Yl.call(t, i) && i !== r && Qr(t, i, { get: /* @__PURE__ */ __name(() => e[i], "get"), enumerable: !(n = Kl(e, i)) || n.enumerable });
      return t;
    }, "ko");
    var Mt = /* @__PURE__ */ __name((t, e, r) => (r = t != null ? Wl(Zl(t)) : {}, ko(e || !t || !t.__esModule ? Qr(r, "default", { value: t, enumerable: true }) : r, t)), "Mt");
    var ec = /* @__PURE__ */ __name((t) => ko(Qr({}, "__esModule", { value: true }), t), "ec");
    function ri(t, e) {
      if (e = e.toLowerCase(), e === "utf8" || e === "utf-8") return new x(ic.encode(t));
      if (e === "base64" || e === "base64url") return t = t.replace(/-/g, "+").replace(/_/g, "/"), t = t.replace(/[^A-Za-z0-9+/]/g, ""), new x([...atob(t)].map((r) => r.charCodeAt(0)));
      if (e === "binary" || e === "ascii" || e === "latin1" || e === "latin-1") return new x([...t].map((r) => r.charCodeAt(0)));
      if (e === "ucs2" || e === "ucs-2" || e === "utf16le" || e === "utf-16le") {
        let r = new x(t.length * 2), n = new DataView(r.buffer);
        for (let i = 0; i < t.length; i++) n.setUint16(i * 2, t.charCodeAt(i), true);
        return r;
      }
      if (e === "hex") {
        let r = new x(t.length / 2);
        for (let n = 0, i = 0; i < t.length; i += 2, n++) r[n] = parseInt(t.slice(i, i + 2), 16);
        return r;
      }
      No(`encoding "${e}"`);
    }
    __name(ri, "ri");
    function tc(t) {
      let r = Object.getOwnPropertyNames(DataView.prototype).filter((a) => a.startsWith("get") || a.startsWith("set")), n = r.map((a) => a.replace("get", "read").replace("set", "write")), i = /* @__PURE__ */ __name((a, m) => function(h = 0) {
        return de(h, "offset"), ke(h, "offset"), ge(h, "offset", this.length - 1), new DataView(this.buffer)[r[a]](h, m);
      }, "i"), o = /* @__PURE__ */ __name((a, m) => function(h, E = 0) {
        let N = r[a].match(/set(\w+\d+)/)[1].toLowerCase(), $ = nc[N];
        return de(E, "offset"), ke(E, "offset"), ge(E, "offset", this.length - 1), rc(h, "value", $[0], $[1]), new DataView(this.buffer)[r[a]](E, h, m), E + parseInt(r[a].match(/\d+/)[0]) / 8;
      }, "o"), s = /* @__PURE__ */ __name((a) => {
        a.forEach((m) => {
          m.includes("Uint") && (t[m.replace("Uint", "UInt")] = t[m]), m.includes("Float64") && (t[m.replace("Float64", "Double")] = t[m]), m.includes("Float32") && (t[m.replace("Float32", "Float")] = t[m]);
        });
      }, "s");
      n.forEach((a, m) => {
        a.startsWith("read") && (t[a] = i(m, false), t[a + "LE"] = i(m, true), t[a + "BE"] = i(m, false)), a.startsWith("write") && (t[a] = o(m, false), t[a + "LE"] = o(m, true), t[a + "BE"] = o(m, false)), s([a, a + "LE", a + "BE"]);
      });
    }
    __name(tc, "tc");
    function No(t) {
      throw new Error(`Buffer polyfill does not implement "${t}"`);
    }
    __name(No, "No");
    function Jr(t, e) {
      if (!(t instanceof Uint8Array)) throw new TypeError(`The "${e}" argument must be an instance of Buffer or Uint8Array`);
    }
    __name(Jr, "Jr");
    function ge(t, e, r = ac + 1) {
      if (t < 0 || t > r) {
        let n = new RangeError(`The value of "${e}" is out of range. It must be >= 0 && <= ${r}. Received ${t}`);
        throw n.code = "ERR_OUT_OF_RANGE", n;
      }
    }
    __name(ge, "ge");
    function de(t, e) {
      if (typeof t != "number") {
        let r = new TypeError(`The "${e}" argument must be of type number. Received type ${typeof t}.`);
        throw r.code = "ERR_INVALID_ARG_TYPE", r;
      }
    }
    __name(de, "de");
    function ke(t, e) {
      if (!Number.isInteger(t) || Number.isNaN(t)) {
        let r = new RangeError(`The value of "${e}" is out of range. It must be an integer. Received ${t}`);
        throw r.code = "ERR_OUT_OF_RANGE", r;
      }
    }
    __name(ke, "ke");
    function rc(t, e, r, n) {
      if (t < r || t > n) {
        let i = new RangeError(`The value of "${e}" is out of range. It must be >= ${r} and <= ${n}. Received ${t}`);
        throw i.code = "ERR_OUT_OF_RANGE", i;
      }
    }
    __name(rc, "rc");
    function Oo(t, e) {
      if (typeof t != "string") {
        let r = new TypeError(`The "${e}" argument must be of type string. Received type ${typeof t}`);
        throw r.code = "ERR_INVALID_ARG_TYPE", r;
      }
    }
    __name(Oo, "Oo");
    function uc(t, e = "utf8") {
      return x.from(t, e);
    }
    __name(uc, "uc");
    var x;
    var nc;
    var ic;
    var oc;
    var sc;
    var ac;
    var w;
    var ni;
    var u = We(() => {
      "use strict";
      x = class t extends Uint8Array {
        static {
          __name(this, "t");
        }
        _isBuffer = true;
        get offset() {
          return this.byteOffset;
        }
        static alloc(e, r = 0, n = "utf8") {
          return Oo(n, "encoding"), t.allocUnsafe(e).fill(r, n);
        }
        static allocUnsafe(e) {
          return t.from(e);
        }
        static allocUnsafeSlow(e) {
          return t.from(e);
        }
        static isBuffer(e) {
          return e && !!e._isBuffer;
        }
        static byteLength(e, r = "utf8") {
          if (typeof e == "string") return ri(e, r).byteLength;
          if (e && e.byteLength) return e.byteLength;
          let n = new TypeError('The "string" argument must be of type string or an instance of Buffer or ArrayBuffer.');
          throw n.code = "ERR_INVALID_ARG_TYPE", n;
        }
        static isEncoding(e) {
          return sc.includes(e);
        }
        static compare(e, r) {
          Jr(e, "buff1"), Jr(r, "buff2");
          for (let n = 0; n < e.length; n++) {
            if (e[n] < r[n]) return -1;
            if (e[n] > r[n]) return 1;
          }
          return e.length === r.length ? 0 : e.length > r.length ? 1 : -1;
        }
        static from(e, r = "utf8") {
          if (e && typeof e == "object" && e.type === "Buffer") return new t(e.data);
          if (typeof e == "number") return new t(new Uint8Array(e));
          if (typeof e == "string") return ri(e, r);
          if (ArrayBuffer.isView(e)) {
            let { byteOffset: n, byteLength: i, buffer: o } = e;
            return "map" in e && typeof e.map == "function" ? new t(e.map((s) => s % 256), n, i) : new t(o, n, i);
          }
          if (e && typeof e == "object" && ("length" in e || "byteLength" in e || "buffer" in e)) return new t(e);
          throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
        }
        static concat(e, r) {
          if (e.length === 0) return t.alloc(0);
          let n = [].concat(...e.map((o) => [...o])), i = t.alloc(r !== void 0 ? r : n.length);
          return i.set(r !== void 0 ? n.slice(0, r) : n), i;
        }
        slice(e = 0, r = this.length) {
          return this.subarray(e, r);
        }
        subarray(e = 0, r = this.length) {
          return Object.setPrototypeOf(super.subarray(e, r), t.prototype);
        }
        reverse() {
          return super.reverse(), this;
        }
        readIntBE(e, r) {
          de(e, "offset"), ke(e, "offset"), ge(e, "offset", this.length - 1), de(r, "byteLength"), ke(r, "byteLength");
          let n = new DataView(this.buffer, e, r), i = 0;
          for (let o = 0; o < r; o++) i = i * 256 + n.getUint8(o);
          return n.getUint8(0) & 128 && (i -= Math.pow(256, r)), i;
        }
        readIntLE(e, r) {
          de(e, "offset"), ke(e, "offset"), ge(e, "offset", this.length - 1), de(r, "byteLength"), ke(r, "byteLength");
          let n = new DataView(this.buffer, e, r), i = 0;
          for (let o = 0; o < r; o++) i += n.getUint8(o) * Math.pow(256, o);
          return n.getUint8(r - 1) & 128 && (i -= Math.pow(256, r)), i;
        }
        readUIntBE(e, r) {
          de(e, "offset"), ke(e, "offset"), ge(e, "offset", this.length - 1), de(r, "byteLength"), ke(r, "byteLength");
          let n = new DataView(this.buffer, e, r), i = 0;
          for (let o = 0; o < r; o++) i = i * 256 + n.getUint8(o);
          return i;
        }
        readUintBE(e, r) {
          return this.readUIntBE(e, r);
        }
        readUIntLE(e, r) {
          de(e, "offset"), ke(e, "offset"), ge(e, "offset", this.length - 1), de(r, "byteLength"), ke(r, "byteLength");
          let n = new DataView(this.buffer, e, r), i = 0;
          for (let o = 0; o < r; o++) i += n.getUint8(o) * Math.pow(256, o);
          return i;
        }
        readUintLE(e, r) {
          return this.readUIntLE(e, r);
        }
        writeIntBE(e, r, n) {
          return e = e < 0 ? e + Math.pow(256, n) : e, this.writeUIntBE(e, r, n);
        }
        writeIntLE(e, r, n) {
          return e = e < 0 ? e + Math.pow(256, n) : e, this.writeUIntLE(e, r, n);
        }
        writeUIntBE(e, r, n) {
          de(r, "offset"), ke(r, "offset"), ge(r, "offset", this.length - 1), de(n, "byteLength"), ke(n, "byteLength");
          let i = new DataView(this.buffer, r, n);
          for (let o = n - 1; o >= 0; o--) i.setUint8(o, e & 255), e = e / 256;
          return r + n;
        }
        writeUintBE(e, r, n) {
          return this.writeUIntBE(e, r, n);
        }
        writeUIntLE(e, r, n) {
          de(r, "offset"), ke(r, "offset"), ge(r, "offset", this.length - 1), de(n, "byteLength"), ke(n, "byteLength");
          let i = new DataView(this.buffer, r, n);
          for (let o = 0; o < n; o++) i.setUint8(o, e & 255), e = e / 256;
          return r + n;
        }
        writeUintLE(e, r, n) {
          return this.writeUIntLE(e, r, n);
        }
        toJSON() {
          return { type: "Buffer", data: Array.from(this) };
        }
        swap16() {
          let e = new DataView(this.buffer, this.byteOffset, this.byteLength);
          for (let r = 0; r < this.length; r += 2) e.setUint16(r, e.getUint16(r, true), false);
          return this;
        }
        swap32() {
          let e = new DataView(this.buffer, this.byteOffset, this.byteLength);
          for (let r = 0; r < this.length; r += 4) e.setUint32(r, e.getUint32(r, true), false);
          return this;
        }
        swap64() {
          let e = new DataView(this.buffer, this.byteOffset, this.byteLength);
          for (let r = 0; r < this.length; r += 8) e.setBigUint64(r, e.getBigUint64(r, true), false);
          return this;
        }
        compare(e, r = 0, n = e.length, i = 0, o = this.length) {
          return Jr(e, "target"), de(r, "targetStart"), de(n, "targetEnd"), de(i, "sourceStart"), de(o, "sourceEnd"), ge(r, "targetStart"), ge(n, "targetEnd", e.length), ge(i, "sourceStart"), ge(o, "sourceEnd", this.length), t.compare(this.slice(i, o), e.slice(r, n));
        }
        equals(e) {
          return Jr(e, "otherBuffer"), this.length === e.length && this.every((r, n) => r === e[n]);
        }
        copy(e, r = 0, n = 0, i = this.length) {
          ge(r, "targetStart"), ge(n, "sourceStart", this.length), ge(i, "sourceEnd"), r >>>= 0, n >>>= 0, i >>>= 0;
          let o = 0;
          for (; n < i && !(this[n] === void 0 || e[r] === void 0); ) e[r] = this[n], o++, n++, r++;
          return o;
        }
        write(e, r, n, i = "utf8") {
          let o = typeof r == "string" ? 0 : r ?? 0, s = typeof n == "string" ? this.length - o : n ?? this.length - o;
          return i = typeof r == "string" ? r : typeof n == "string" ? n : i, de(o, "offset"), de(s, "length"), ge(o, "offset", this.length), ge(s, "length", this.length), (i === "ucs2" || i === "ucs-2" || i === "utf16le" || i === "utf-16le") && (s = s - s % 2), ri(e, i).copy(this, o, 0, s);
        }
        fill(e = 0, r = 0, n = this.length, i = "utf-8") {
          let o = typeof r == "string" ? 0 : r, s = typeof n == "string" ? this.length : n;
          if (i = typeof r == "string" ? r : typeof n == "string" ? n : i, e = t.from(typeof e == "number" ? [e] : e ?? [], i), Oo(i, "encoding"), ge(o, "offset", this.length), ge(s, "end", this.length), e.length !== 0) for (let a = o; a < s; a += e.length) super.set(e.slice(0, e.length + a >= this.length ? this.length - a : e.length), a);
          return this;
        }
        includes(e, r = null, n = "utf-8") {
          return this.indexOf(e, r, n) !== -1;
        }
        lastIndexOf(e, r = null, n = "utf-8") {
          return this.indexOf(e, r, n, true);
        }
        indexOf(e, r = null, n = "utf-8", i = false) {
          let o = i ? this.findLastIndex.bind(this) : this.findIndex.bind(this);
          n = typeof r == "string" ? r : n;
          let s = t.from(typeof e == "number" ? [e] : e, n), a = typeof r == "string" ? 0 : r;
          return a = typeof r == "number" ? a : null, a = Number.isNaN(a) ? null : a, a ??= i ? this.length : 0, a = a < 0 ? this.length + a : a, s.length === 0 && i === false ? a >= this.length ? this.length : a : s.length === 0 && i === true ? (a >= this.length ? this.length : a) || this.length : o((m, h) => (i ? h <= a : h >= a) && this[h] === s[0] && s.every((N, $) => this[h + $] === N));
        }
        toString(e = "utf8", r = 0, n = this.length) {
          if (r = r < 0 ? 0 : r, e = e.toString().toLowerCase(), n <= 0) return "";
          if (e === "utf8" || e === "utf-8") return oc.decode(this.slice(r, n));
          if (e === "base64" || e === "base64url") {
            let i = btoa(this.reduce((o, s) => o + ni(s), ""));
            return e === "base64url" ? i.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : i;
          }
          if (e === "binary" || e === "ascii" || e === "latin1" || e === "latin-1") return this.slice(r, n).reduce((i, o) => i + ni(o & (e === "ascii" ? 127 : 255)), "");
          if (e === "ucs2" || e === "ucs-2" || e === "utf16le" || e === "utf-16le") {
            let i = new DataView(this.buffer.slice(r, n));
            return Array.from({ length: i.byteLength / 2 }, (o, s) => s * 2 + 1 < i.byteLength ? ni(i.getUint16(s * 2, true)) : "").join("");
          }
          if (e === "hex") return this.slice(r, n).reduce((i, o) => i + o.toString(16).padStart(2, "0"), "");
          No(`encoding "${e}"`);
        }
        toLocaleString() {
          return this.toString();
        }
        inspect() {
          return `<Buffer ${this.toString("hex").match(/.{1,2}/g).join(" ")}>`;
        }
      };
      nc = { int8: [-128, 127], int16: [-32768, 32767], int32: [-2147483648, 2147483647], uint8: [0, 255], uint16: [0, 65535], uint32: [0, 4294967295], float32: [-1 / 0, 1 / 0], float64: [-1 / 0, 1 / 0], bigint64: [-0x8000000000000000n, 0x7fffffffffffffffn], biguint64: [0n, 0xffffffffffffffffn] }, ic = new TextEncoder(), oc = new TextDecoder(), sc = ["utf8", "utf-8", "hex", "base64", "ascii", "binary", "base64url", "ucs2", "ucs-2", "utf16le", "utf-16le", "latin1", "latin-1"], ac = 4294967295;
      tc(x.prototype);
      w = new Proxy(uc, { construct(t, [e, r]) {
        return x.from(e, r);
      }, get(t, e) {
        return x[e];
      } }), ni = String.fromCodePoint;
    });
    var b;
    var S;
    var l = We(() => {
      "use strict";
      b = { nextTick: /* @__PURE__ */ __name((t, ...e) => {
        setTimeout(() => {
          t(...e);
        }, 0);
      }, "nextTick"), env: {}, version: "", cwd: /* @__PURE__ */ __name(() => "/", "cwd"), stderr: {}, argv: ["/bin/node"], pid: 1e4 }, { cwd: S } = b;
    });
    var T;
    var c = We(() => {
      "use strict";
      T = globalThis.performance ?? (() => {
        let t = Date.now();
        return { now: /* @__PURE__ */ __name(() => Date.now() - t, "now") };
      })();
    });
    var v;
    var p = We(() => {
      "use strict";
      v = /* @__PURE__ */ __name(() => {
      }, "v");
      v.prototype = v;
    });
    function Lo(t, e) {
      var r, n, i, o, s, a, m, h, E = t.constructor, N = E.precision;
      if (!t.s || !e.s) return e.s || (e = new E(t)), se ? te(e, N) : e;
      if (m = t.d, h = e.d, s = t.e, i = e.e, m = m.slice(), o = s - i, o) {
        for (o < 0 ? (n = m, o = -o, a = h.length) : (n = h, i = s, a = m.length), s = Math.ceil(N / ie), a = s > a ? s + 1 : a + 1, o > a && (o = a, n.length = 1), n.reverse(); o--; ) n.push(0);
        n.reverse();
      }
      for (a = m.length, o = h.length, a - o < 0 && (o = a, n = h, h = m, m = n), r = 0; o; ) r = (m[--o] = m[o] + h[o] + r) / he | 0, m[o] %= he;
      for (r && (m.unshift(r), ++i), a = m.length; m[--a] == 0; ) m.pop();
      return e.d = m, e.e = i, se ? te(e, N) : e;
    }
    __name(Lo, "Lo");
    function Xe(t, e, r) {
      if (t !== ~~t || t < e || t > r) throw Error(wt + t);
    }
    __name(Xe, "Xe");
    function Ke(t) {
      var e, r, n, i = t.length - 1, o = "", s = t[0];
      if (i > 0) {
        for (o += s, e = 1; e < i; e++) n = t[e] + "", r = ie - n.length, r && (o += lt(r)), o += n;
        s = t[e], n = s + "", r = ie - n.length, r && (o += lt(r));
      } else if (s === 0) return "0";
      for (; s % 10 === 0; ) s /= 10;
      return o + s;
    }
    __name(Ke, "Ke");
    function Fo(t, e) {
      var r, n, i, o, s, a, m = 0, h = 0, E = t.constructor, N = E.precision;
      if (me(t) > 16) throw Error(oi + me(t));
      if (!t.s) return new E(De);
      for (e == null ? (se = false, a = N) : a = e, s = new E(0.03125); t.abs().gte(0.1); ) t = t.times(s), h += 5;
      for (n = Math.log(yt(2, h)) / Math.LN10 * 2 + 5 | 0, a += n, r = i = o = new E(De), E.precision = a; ; ) {
        if (i = te(i.times(t), a), r = r.times(++m), s = o.plus(ot(i, r, a)), Ke(s.d).slice(0, a) === Ke(o.d).slice(0, a)) {
          for (; h--; ) o = te(o.times(o), a);
          return E.precision = N, e == null ? (se = true, te(o, N)) : o;
        }
        o = s;
      }
    }
    __name(Fo, "Fo");
    function me(t) {
      for (var e = t.e * ie, r = t.d[0]; r >= 10; r /= 10) e++;
      return e;
    }
    __name(me, "me");
    function ii(t, e, r) {
      if (e > t.LN10.sd()) throw se = true, r && (t.precision = r), Error(Fe + "LN10 precision limit exceeded");
      return te(new t(t.LN10), e);
    }
    __name(ii, "ii");
    function lt(t) {
      for (var e = ""; t--; ) e += "0";
      return e;
    }
    __name(lt, "lt");
    function ar(t, e) {
      var r, n, i, o, s, a, m, h, E, N = 1, $ = 10, U = t, B = U.d, q = U.constructor, J = q.precision;
      if (U.s < 1) throw Error(Fe + (U.s ? "NaN" : "-Infinity"));
      if (U.eq(De)) return new q(0);
      if (e == null ? (se = false, h = J) : h = e, U.eq(10)) return e == null && (se = true), ii(q, h);
      if (h += $, q.precision = h, r = Ke(B), n = r.charAt(0), o = me(U), Math.abs(o) < 15e14) {
        for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3; ) U = U.times(t), r = Ke(U.d), n = r.charAt(0), N++;
        o = me(U), n > 1 ? (U = new q("0." + r), o++) : U = new q(n + "." + r.slice(1));
      } else return m = ii(q, h + 2, J).times(o + ""), U = ar(new q(n + "." + r.slice(1)), h - $).plus(m), q.precision = J, e == null ? (se = true, te(U, J)) : U;
      for (a = s = U = ot(U.minus(De), U.plus(De), h), E = te(U.times(U), h), i = 3; ; ) {
        if (s = te(s.times(E), h), m = a.plus(ot(s, new q(i), h)), Ke(m.d).slice(0, h) === Ke(a.d).slice(0, h)) return a = a.times(2), o !== 0 && (a = a.plus(ii(q, h + 2, J).times(o + ""))), a = ot(a, new q(N), h), q.precision = J, e == null ? (se = true, te(a, J)) : a;
        a = m, i += 2;
      }
    }
    __name(ar, "ar");
    function Do(t, e) {
      var r, n, i;
      for ((r = e.indexOf(".")) > -1 && (e = e.replace(".", "")), (n = e.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +e.slice(n + 1), e = e.substring(0, n)) : r < 0 && (r = e.length), n = 0; e.charCodeAt(n) === 48; ) ++n;
      for (i = e.length; e.charCodeAt(i - 1) === 48; ) --i;
      if (e = e.slice(n, i), e) {
        if (i -= n, r = r - n - 1, t.e = Lt(r / ie), t.d = [], n = (r + 1) % ie, r < 0 && (n += ie), n < i) {
          for (n && t.d.push(+e.slice(0, n)), i -= ie; n < i; ) t.d.push(+e.slice(n, n += ie));
          e = e.slice(n), n = ie - e.length;
        } else n -= i;
        for (; n--; ) e += "0";
        if (t.d.push(+e), se && (t.e > Gr || t.e < -Gr)) throw Error(oi + r);
      } else t.s = 0, t.e = 0, t.d = [0];
      return t;
    }
    __name(Do, "Do");
    function te(t, e, r) {
      var n, i, o, s, a, m, h, E, N = t.d;
      for (s = 1, o = N[0]; o >= 10; o /= 10) s++;
      if (n = e - s, n < 0) n += ie, i = e, h = N[E = 0];
      else {
        if (E = Math.ceil((n + 1) / ie), o = N.length, E >= o) return t;
        for (h = o = N[E], s = 1; o >= 10; o /= 10) s++;
        n %= ie, i = n - ie + s;
      }
      if (r !== void 0 && (o = yt(10, s - i - 1), a = h / o % 10 | 0, m = e < 0 || N[E + 1] !== void 0 || h % o, m = r < 4 ? (a || m) && (r == 0 || r == (t.s < 0 ? 3 : 2)) : a > 5 || a == 5 && (r == 4 || m || r == 6 && (n > 0 ? i > 0 ? h / yt(10, s - i) : 0 : N[E - 1]) % 10 & 1 || r == (t.s < 0 ? 8 : 7))), e < 1 || !N[0]) return m ? (o = me(t), N.length = 1, e = e - o - 1, N[0] = yt(10, (ie - e % ie) % ie), t.e = Lt(-e / ie) || 0) : (N.length = 1, N[0] = t.e = t.s = 0), t;
      if (n == 0 ? (N.length = E, o = 1, E--) : (N.length = E + 1, o = yt(10, ie - n), N[E] = i > 0 ? (h / yt(10, s - i) % yt(10, i) | 0) * o : 0), m) for (; ; ) if (E == 0) {
        (N[0] += o) == he && (N[0] = 1, ++t.e);
        break;
      } else {
        if (N[E] += o, N[E] != he) break;
        N[E--] = 0, o = 1;
      }
      for (n = N.length; N[--n] === 0; ) N.pop();
      if (se && (t.e > Gr || t.e < -Gr)) throw Error(oi + me(t));
      return t;
    }
    __name(te, "te");
    function $o(t, e) {
      var r, n, i, o, s, a, m, h, E, N, $ = t.constructor, U = $.precision;
      if (!t.s || !e.s) return e.s ? e.s = -e.s : e = new $(t), se ? te(e, U) : e;
      if (m = t.d, N = e.d, n = e.e, h = t.e, m = m.slice(), s = h - n, s) {
        for (E = s < 0, E ? (r = m, s = -s, a = N.length) : (r = N, n = h, a = m.length), i = Math.max(Math.ceil(U / ie), a) + 2, s > i && (s = i, r.length = 1), r.reverse(), i = s; i--; ) r.push(0);
        r.reverse();
      } else {
        for (i = m.length, a = N.length, E = i < a, E && (a = i), i = 0; i < a; i++) if (m[i] != N[i]) {
          E = m[i] < N[i];
          break;
        }
        s = 0;
      }
      for (E && (r = m, m = N, N = r, e.s = -e.s), a = m.length, i = N.length - a; i > 0; --i) m[a++] = 0;
      for (i = N.length; i > s; ) {
        if (m[--i] < N[i]) {
          for (o = i; o && m[--o] === 0; ) m[o] = he - 1;
          --m[o], m[i] += he;
        }
        m[i] -= N[i];
      }
      for (; m[--a] === 0; ) m.pop();
      for (; m[0] === 0; m.shift()) --n;
      return m[0] ? (e.d = m, e.e = n, se ? te(e, U) : e) : new $(0);
    }
    __name($o, "$o");
    function bt(t, e, r) {
      var n, i = me(t), o = Ke(t.d), s = o.length;
      return e ? (r && (n = r - s) > 0 ? o = o.charAt(0) + "." + o.slice(1) + lt(n) : s > 1 && (o = o.charAt(0) + "." + o.slice(1)), o = o + (i < 0 ? "e" : "e+") + i) : i < 0 ? (o = "0." + lt(-i - 1) + o, r && (n = r - s) > 0 && (o += lt(n))) : i >= s ? (o += lt(i + 1 - s), r && (n = r - i - 1) > 0 && (o = o + "." + lt(n))) : ((n = i + 1) < s && (o = o.slice(0, n) + "." + o.slice(n)), r && (n = r - s) > 0 && (i + 1 === s && (o += "."), o += lt(n))), t.s < 0 ? "-" + o : o;
    }
    __name(bt, "bt");
    function Mo(t, e) {
      if (t.length > e) return t.length = e, true;
    }
    __name(Mo, "Mo");
    function Uo(t) {
      var e, r, n;
      function i(o) {
        var s = this;
        if (!(s instanceof i)) return new i(o);
        if (s.constructor = i, o instanceof i) {
          s.s = o.s, s.e = o.e, s.d = (o = o.d) ? o.slice() : o;
          return;
        }
        if (typeof o == "number") {
          if (o * 0 !== 0) throw Error(wt + o);
          if (o > 0) s.s = 1;
          else if (o < 0) o = -o, s.s = -1;
          else {
            s.s = 0, s.e = 0, s.d = [0];
            return;
          }
          if (o === ~~o && o < 1e7) {
            s.e = 0, s.d = [o];
            return;
          }
          return Do(s, o.toString());
        } else if (typeof o != "string") throw Error(wt + o);
        if (o.charCodeAt(0) === 45 ? (o = o.slice(1), s.s = -1) : s.s = 1, cc.test(o)) Do(s, o);
        else throw Error(wt + o);
      }
      __name(i, "i");
      if (i.prototype = V, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = Uo, i.config = i.set = pc, t === void 0 && (t = {}), t) for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], e = 0; e < n.length; ) t.hasOwnProperty(r = n[e++]) || (t[r] = this[r]);
      return i.config(t), i;
    }
    __name(Uo, "Uo");
    function pc(t) {
      if (!t || typeof t != "object") throw Error(Fe + "Object expected");
      var e, r, n, i = ["precision", 1, _t, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (e = 0; e < i.length; e += 3) if ((n = t[r = i[e]]) !== void 0) if (Lt(n) === n && n >= i[e + 1] && n <= i[e + 2]) this[r] = n;
      else throw Error(wt + r + ": " + n);
      if ((n = t[r = "LN10"]) !== void 0) if (n == Math.LN10) this[r] = new this(n);
      else throw Error(wt + r + ": " + n);
      return this;
    }
    __name(pc, "pc");
    var _t;
    var lc;
    var Vo;
    var se;
    var Fe;
    var wt;
    var oi;
    var Lt;
    var yt;
    var cc;
    var De;
    var he;
    var ie;
    var _o;
    var Gr;
    var V;
    var ot;
    var Vo;
    var qo = We(() => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      _t = 1e9, lc = { precision: 20, rounding: 4, toExpNeg: -7, toExpPos: 21, LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286" }, se = true, Fe = "[DecimalError] ", wt = Fe + "Invalid argument: ", oi = Fe + "Exponent out of range: ", Lt = Math.floor, yt = Math.pow, cc = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, he = 1e7, ie = 7, _o = 9007199254740991, Gr = Lt(_o / ie), V = {};
      V.absoluteValue = V.abs = function() {
        var t = new this.constructor(this);
        return t.s && (t.s = 1), t;
      };
      V.comparedTo = V.cmp = function(t) {
        var e, r, n, i, o = this;
        if (t = new o.constructor(t), o.s !== t.s) return o.s || -t.s;
        if (o.e !== t.e) return o.e > t.e ^ o.s < 0 ? 1 : -1;
        for (n = o.d.length, i = t.d.length, e = 0, r = n < i ? n : i; e < r; ++e) if (o.d[e] !== t.d[e]) return o.d[e] > t.d[e] ^ o.s < 0 ? 1 : -1;
        return n === i ? 0 : n > i ^ o.s < 0 ? 1 : -1;
      };
      V.decimalPlaces = V.dp = function() {
        var t = this, e = t.d.length - 1, r = (e - t.e) * ie;
        if (e = t.d[e], e) for (; e % 10 == 0; e /= 10) r--;
        return r < 0 ? 0 : r;
      };
      V.dividedBy = V.div = function(t) {
        return ot(this, new this.constructor(t));
      };
      V.dividedToIntegerBy = V.idiv = function(t) {
        var e = this, r = e.constructor;
        return te(ot(e, new r(t), 0, 1), r.precision);
      };
      V.equals = V.eq = function(t) {
        return !this.cmp(t);
      };
      V.exponent = function() {
        return me(this);
      };
      V.greaterThan = V.gt = function(t) {
        return this.cmp(t) > 0;
      };
      V.greaterThanOrEqualTo = V.gte = function(t) {
        return this.cmp(t) >= 0;
      };
      V.isInteger = V.isint = function() {
        return this.e > this.d.length - 2;
      };
      V.isNegative = V.isneg = function() {
        return this.s < 0;
      };
      V.isPositive = V.ispos = function() {
        return this.s > 0;
      };
      V.isZero = function() {
        return this.s === 0;
      };
      V.lessThan = V.lt = function(t) {
        return this.cmp(t) < 0;
      };
      V.lessThanOrEqualTo = V.lte = function(t) {
        return this.cmp(t) < 1;
      };
      V.logarithm = V.log = function(t) {
        var e, r = this, n = r.constructor, i = n.precision, o = i + 5;
        if (t === void 0) t = new n(10);
        else if (t = new n(t), t.s < 1 || t.eq(De)) throw Error(Fe + "NaN");
        if (r.s < 1) throw Error(Fe + (r.s ? "NaN" : "-Infinity"));
        return r.eq(De) ? new n(0) : (se = false, e = ot(ar(r, o), ar(t, o), o), se = true, te(e, i));
      };
      V.minus = V.sub = function(t) {
        var e = this;
        return t = new e.constructor(t), e.s == t.s ? $o(e, t) : Lo(e, (t.s = -t.s, t));
      };
      V.modulo = V.mod = function(t) {
        var e, r = this, n = r.constructor, i = n.precision;
        if (t = new n(t), !t.s) throw Error(Fe + "NaN");
        return r.s ? (se = false, e = ot(r, t, 0, 1).times(t), se = true, r.minus(e)) : te(new n(r), i);
      };
      V.naturalExponential = V.exp = function() {
        return Fo(this);
      };
      V.naturalLogarithm = V.ln = function() {
        return ar(this);
      };
      V.negated = V.neg = function() {
        var t = new this.constructor(this);
        return t.s = -t.s || 0, t;
      };
      V.plus = V.add = function(t) {
        var e = this;
        return t = new e.constructor(t), e.s == t.s ? Lo(e, t) : $o(e, (t.s = -t.s, t));
      };
      V.precision = V.sd = function(t) {
        var e, r, n, i = this;
        if (t !== void 0 && t !== !!t && t !== 1 && t !== 0) throw Error(wt + t);
        if (e = me(i) + 1, n = i.d.length - 1, r = n * ie + 1, n = i.d[n], n) {
          for (; n % 10 == 0; n /= 10) r--;
          for (n = i.d[0]; n >= 10; n /= 10) r++;
        }
        return t && e > r ? e : r;
      };
      V.squareRoot = V.sqrt = function() {
        var t, e, r, n, i, o, s, a = this, m = a.constructor;
        if (a.s < 1) {
          if (!a.s) return new m(0);
          throw Error(Fe + "NaN");
        }
        for (t = me(a), se = false, i = Math.sqrt(+a), i == 0 || i == 1 / 0 ? (e = Ke(a.d), (e.length + t) % 2 == 0 && (e += "0"), i = Math.sqrt(e), t = Lt((t + 1) / 2) - (t < 0 || t % 2), i == 1 / 0 ? e = "5e" + t : (e = i.toExponential(), e = e.slice(0, e.indexOf("e") + 1) + t), n = new m(e)) : n = new m(i.toString()), r = m.precision, i = s = r + 3; ; ) if (o = n, n = o.plus(ot(a, o, s + 2)).times(0.5), Ke(o.d).slice(0, s) === (e = Ke(n.d)).slice(0, s)) {
          if (e = e.slice(s - 3, s + 1), i == s && e == "4999") {
            if (te(o, r + 1, 0), o.times(o).eq(a)) {
              n = o;
              break;
            }
          } else if (e != "9999") break;
          s += 4;
        }
        return se = true, te(n, r);
      };
      V.times = V.mul = function(t) {
        var e, r, n, i, o, s, a, m, h, E = this, N = E.constructor, $ = E.d, U = (t = new N(t)).d;
        if (!E.s || !t.s) return new N(0);
        for (t.s *= E.s, r = E.e + t.e, m = $.length, h = U.length, m < h && (o = $, $ = U, U = o, s = m, m = h, h = s), o = [], s = m + h, n = s; n--; ) o.push(0);
        for (n = h; --n >= 0; ) {
          for (e = 0, i = m + n; i > n; ) a = o[i] + U[n] * $[i - n - 1] + e, o[i--] = a % he | 0, e = a / he | 0;
          o[i] = (o[i] + e) % he | 0;
        }
        for (; !o[--s]; ) o.pop();
        return e ? ++r : o.shift(), t.d = o, t.e = r, se ? te(t, N.precision) : t;
      };
      V.toDecimalPlaces = V.todp = function(t, e) {
        var r = this, n = r.constructor;
        return r = new n(r), t === void 0 ? r : (Xe(t, 0, _t), e === void 0 ? e = n.rounding : Xe(e, 0, 8), te(r, t + me(r) + 1, e));
      };
      V.toExponential = function(t, e) {
        var r, n = this, i = n.constructor;
        return t === void 0 ? r = bt(n, true) : (Xe(t, 0, _t), e === void 0 ? e = i.rounding : Xe(e, 0, 8), n = te(new i(n), t + 1, e), r = bt(n, true, t + 1)), r;
      };
      V.toFixed = function(t, e) {
        var r, n, i = this, o = i.constructor;
        return t === void 0 ? bt(i) : (Xe(t, 0, _t), e === void 0 ? e = o.rounding : Xe(e, 0, 8), n = te(new o(i), t + me(i) + 1, e), r = bt(n.abs(), false, t + me(n) + 1), i.isneg() && !i.isZero() ? "-" + r : r);
      };
      V.toInteger = V.toint = function() {
        var t = this, e = t.constructor;
        return te(new e(t), me(t) + 1, e.rounding);
      };
      V.toNumber = function() {
        return +this;
      };
      V.toPower = V.pow = function(t) {
        var e, r, n, i, o, s, a = this, m = a.constructor, h = 12, E = +(t = new m(t));
        if (!t.s) return new m(De);
        if (a = new m(a), !a.s) {
          if (t.s < 1) throw Error(Fe + "Infinity");
          return a;
        }
        if (a.eq(De)) return a;
        if (n = m.precision, t.eq(De)) return te(a, n);
        if (e = t.e, r = t.d.length - 1, s = e >= r, o = a.s, s) {
          if ((r = E < 0 ? -E : E) <= _o) {
            for (i = new m(De), e = Math.ceil(n / ie + 4), se = false; r % 2 && (i = i.times(a), Mo(i.d, e)), r = Lt(r / 2), r !== 0; ) a = a.times(a), Mo(a.d, e);
            return se = true, t.s < 0 ? new m(De).div(i) : te(i, n);
          }
        } else if (o < 0) throw Error(Fe + "NaN");
        return o = o < 0 && t.d[Math.max(e, r)] & 1 ? -1 : 1, a.s = 1, se = false, i = t.times(ar(a, n + h)), se = true, i = Fo(i), i.s = o, i;
      };
      V.toPrecision = function(t, e) {
        var r, n, i = this, o = i.constructor;
        return t === void 0 ? (r = me(i), n = bt(i, r <= o.toExpNeg || r >= o.toExpPos)) : (Xe(t, 1, _t), e === void 0 ? e = o.rounding : Xe(e, 0, 8), i = te(new o(i), t, e), r = me(i), n = bt(i, t <= r || r <= o.toExpNeg, t)), n;
      };
      V.toSignificantDigits = V.tosd = function(t, e) {
        var r = this, n = r.constructor;
        return t === void 0 ? (t = n.precision, e = n.rounding) : (Xe(t, 1, _t), e === void 0 ? e = n.rounding : Xe(e, 0, 8)), te(new n(r), t, e);
      };
      V.toString = V.valueOf = V.val = V.toJSON = V[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = function() {
        var t = this, e = me(t), r = t.constructor;
        return bt(t, e <= r.toExpNeg || e >= r.toExpPos);
      };
      ot = /* @__PURE__ */ (function() {
        function t(n, i) {
          var o, s = 0, a = n.length;
          for (n = n.slice(); a--; ) o = n[a] * i + s, n[a] = o % he | 0, s = o / he | 0;
          return s && n.unshift(s), n;
        }
        __name(t, "t");
        function e(n, i, o, s) {
          var a, m;
          if (o != s) m = o > s ? 1 : -1;
          else for (a = m = 0; a < o; a++) if (n[a] != i[a]) {
            m = n[a] > i[a] ? 1 : -1;
            break;
          }
          return m;
        }
        __name(e, "e");
        function r(n, i, o) {
          for (var s = 0; o--; ) n[o] -= s, s = n[o] < i[o] ? 1 : 0, n[o] = s * he + n[o] - i[o];
          for (; !n[0] && n.length > 1; ) n.shift();
        }
        __name(r, "r");
        return function(n, i, o, s) {
          var a, m, h, E, N, $, U, B, q, J, Z, L, z, ce, Ie, Se, pe, f, g = n.constructor, y = n.s == i.s ? 1 : -1, k = n.d, P = i.d;
          if (!n.s) return new g(n);
          if (!i.s) throw Error(Fe + "Division by zero");
          for (m = n.e - i.e, pe = P.length, Ie = k.length, U = new g(y), B = U.d = [], h = 0; P[h] == (k[h] || 0); ) ++h;
          if (P[h] > (k[h] || 0) && --m, o == null ? L = o = g.precision : s ? L = o + (me(n) - me(i)) + 1 : L = o, L < 0) return new g(0);
          if (L = L / ie + 2 | 0, h = 0, pe == 1) for (E = 0, P = P[0], L++; (h < Ie || E) && L--; h++) z = E * he + (k[h] || 0), B[h] = z / P | 0, E = z % P | 0;
          else {
            for (E = he / (P[0] + 1) | 0, E > 1 && (P = t(P, E), k = t(k, E), pe = P.length, Ie = k.length), ce = pe, q = k.slice(0, pe), J = q.length; J < pe; ) q[J++] = 0;
            f = P.slice(), f.unshift(0), Se = P[0], P[1] >= he / 2 && ++Se;
            do
              E = 0, a = e(P, q, pe, J), a < 0 ? (Z = q[0], pe != J && (Z = Z * he + (q[1] || 0)), E = Z / Se | 0, E > 1 ? (E >= he && (E = he - 1), N = t(P, E), $ = N.length, J = q.length, a = e(N, q, $, J), a == 1 && (E--, r(N, pe < $ ? f : P, $))) : (E == 0 && (a = E = 1), N = P.slice()), $ = N.length, $ < J && N.unshift(0), r(q, N, J), a == -1 && (J = q.length, a = e(P, q, pe, J), a < 1 && (E++, r(q, pe < J ? f : P, J))), J = q.length) : a === 0 && (E++, q = [0]), B[h++] = E, a && q[0] ? q[J++] = k[ce] || 0 : (q = [k[ce]], J = 1);
            while ((ce++ < Ie || q[0] !== void 0) && L--);
          }
          return B[0] || B.shift(), U.e = m, te(U, s ? o + me(U) + 1 : o);
        };
      })();
      Vo = Uo(lc);
      De = new Vo(1);
    });
    var d = We(() => {
      "use strict";
      qo();
    });
    var ls = {};
    Dt(ls, { Hash: /* @__PURE__ */ __name(() => pr, "Hash"), createHash: /* @__PURE__ */ __name(() => us, "createHash"), default: /* @__PURE__ */ __name(() => $t, "default"), randomFillSync: /* @__PURE__ */ __name(() => as, "randomFillSync"), randomUUID: /* @__PURE__ */ __name(() => ss, "randomUUID"), webcrypto: /* @__PURE__ */ __name(() => dr, "webcrypto") });
    function ss() {
      return globalThis.crypto.randomUUID();
    }
    __name(ss, "ss");
    function as(t, e, r) {
      return e !== void 0 && (r !== void 0 ? t = t.subarray(e, e + r) : t = t.subarray(e)), globalThis.crypto.getRandomValues(t);
    }
    __name(as, "as");
    function us(t) {
      return new pr(t);
    }
    __name(us, "us");
    var dr;
    var pr;
    var $t;
    var Kr = We(() => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      dr = globalThis.crypto;
      pr = class {
        static {
          __name(this, "pr");
        }
        #e = [];
        #t;
        constructor(e) {
          this.#t = e;
        }
        update(e) {
          this.#e.push(e);
        }
        async digest() {
          let e = new Uint8Array(this.#e.reduce((i, o) => i + o.length, 0)), r = 0;
          for (let i of this.#e) e.set(i, r), r += i.length;
          let n = await globalThis.crypto.subtle.digest(this.#t, e);
          return new Uint8Array(n);
        }
      }, $t = { webcrypto: dr, randomUUID: ss, randomFillSync: as, createHash: us, Hash: pr };
    });
    var cs = Nt(() => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
    });
    var ps = Nt((ey, yc) => {
      yc.exports = { name: "@prisma/engines-version", version: "8.1.0-1.d1b3f377ca835d73fd50954a5e22128b9ebdd6b8", main: "index.js", types: "index.d.ts", license: "Apache-2.0", author: "Tim Suchanek <suchanek@prisma.io>", prisma: { enginesVersion: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8" }, repository: { type: "git", url: "https://github.com/prisma/engines-wrapper.git", directory: "packages/engines-version" }, devDependencies: { "@types/node": "18.19.76", typescript: "4.9.5" }, files: ["index.js", "index.d.ts"], scripts: { build: "tsc -d" } };
    });
    var ds = Nt((Xr) => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      Object.defineProperty(Xr, "__esModule", { value: true });
      Xr.enginesVersion = void 0;
      Xr.enginesVersion = ps().prisma.enginesVersion;
    });
    var hs = Nt((my, gs) => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      gs.exports = (t, e = 1, r) => {
        if (r = { indent: " ", includeEmptyLines: false, ...r }, typeof t != "string") throw new TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof t}\``);
        if (typeof e != "number") throw new TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof e}\``);
        if (typeof r.indent != "string") throw new TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof r.indent}\``);
        if (e === 0) return t;
        let n = r.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
        return t.replace(n, r.indent.repeat(e));
      };
    });
    var ws = Nt(($y, Yr) => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      Yr.exports = (t = {}) => {
        let e;
        if (t.repoUrl) e = t.repoUrl;
        else if (t.user && t.repo) e = `https://github.com/${t.user}/${t.repo}`;
        else throw new Error("You need to specify either the `repoUrl` option or both the `user` and `repo` options");
        let r = new URL(`${e}/issues/new`), n = ["body", "title", "labels", "template", "milestone", "assignee", "projects"];
        for (let i of n) {
          let o = t[i];
          if (o !== void 0) {
            if (i === "labels" || i === "projects") {
              if (!Array.isArray(o)) throw new TypeError(`The \`${i}\` option should be an array`);
              o = o.join(",");
            }
            r.searchParams.set(i, o);
          }
        }
        return r.toString();
      };
      Yr.exports.default = Yr.exports;
    });
    var yi = Nt((Ab, Es) => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      Es.exports = /* @__PURE__ */ (function() {
        function t(e, r, n, i, o) {
          return e < r || n < r ? e > n ? n + 1 : e + 1 : i === o ? r : r + 1;
        }
        __name(t, "t");
        return function(e, r) {
          if (e === r) return 0;
          if (e.length > r.length) {
            var n = e;
            e = r, r = n;
          }
          for (var i = e.length, o = r.length; i > 0 && e.charCodeAt(i - 1) === r.charCodeAt(o - 1); ) i--, o--;
          for (var s = 0; s < i && e.charCodeAt(s) === r.charCodeAt(s); ) s++;
          if (i -= s, o -= s, i === 0 || o < 3) return o;
          var a = 0, m, h, E, N, $, U, B, q, J, Z, L, z, ce = [];
          for (m = 0; m < i; m++) ce.push(m + 1), ce.push(e.charCodeAt(s + m));
          for (var Ie = ce.length - 1; a < o - 3; ) for (J = r.charCodeAt(s + (h = a)), Z = r.charCodeAt(s + (E = a + 1)), L = r.charCodeAt(s + (N = a + 2)), z = r.charCodeAt(s + ($ = a + 3)), U = a += 4, m = 0; m < Ie; m += 2) B = ce[m], q = ce[m + 1], h = t(B, h, E, J, q), E = t(h, E, N, Z, q), N = t(E, N, $, L, q), U = t(N, $, U, z, q), ce[m] = U, $ = N, N = E, E = h, h = B;
          for (; a < o; ) for (J = r.charCodeAt(s + (h = a)), U = ++a, m = 0; m < Ie; m += 2) B = ce[m], ce[m] = U = t(B, h, U, J, ce[m + 1]), h = B;
          return U;
        };
      })();
    });
    var As = We(() => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
    });
    var Rs = We(() => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
    });
    var yn;
    var Ys = We(() => {
      "use strict";
      u();
      l();
      c();
      p();
      d();
      yn = class {
        static {
          __name(this, "yn");
        }
        events = {};
        on(e, r) {
          return this.events[e] || (this.events[e] = []), this.events[e].push(r), this;
        }
        emit(e, ...r) {
          return this.events[e] ? (this.events[e].forEach((n) => {
            n(...r);
          }), true) : false;
        }
      };
    });
    var cf = {};
    Dt(cf, { AnyNull: /* @__PURE__ */ __name(() => Ee.AnyNull, "AnyNull"), DMMF: /* @__PURE__ */ __name(() => yr, "DMMF"), DbNull: /* @__PURE__ */ __name(() => Ee.DbNull, "DbNull"), Debug: /* @__PURE__ */ __name(() => ye, "Debug"), Decimal: /* @__PURE__ */ __name(() => zl.Decimal, "Decimal"), Extensions: /* @__PURE__ */ __name(() => si, "Extensions"), JsonNull: /* @__PURE__ */ __name(() => Ee.JsonNull, "JsonNull"), NullTypes: /* @__PURE__ */ __name(() => Ee.NullTypes, "NullTypes"), ObjectEnumValue: /* @__PURE__ */ __name(() => Ee.ObjectEnumValue, "ObjectEnumValue"), PrismaClientInitializationError: /* @__PURE__ */ __name(() => K.PrismaClientInitializationError, "PrismaClientInitializationError"), PrismaClientKnownRequestError: /* @__PURE__ */ __name(() => K.PrismaClientKnownRequestError, "PrismaClientKnownRequestError"), PrismaClientRustPanicError: /* @__PURE__ */ __name(() => K.PrismaClientRustPanicError, "PrismaClientRustPanicError"), PrismaClientUnknownRequestError: /* @__PURE__ */ __name(() => K.PrismaClientUnknownRequestError, "PrismaClientUnknownRequestError"), PrismaClientValidationError: /* @__PURE__ */ __name(() => K.PrismaClientValidationError, "PrismaClientValidationError"), Public: /* @__PURE__ */ __name(() => ai, "Public"), Sql: /* @__PURE__ */ __name(() => it.Sql, "Sql"), createParam: /* @__PURE__ */ __name(() => Js, "createParam"), defineDmmfProperty: /* @__PURE__ */ __name(() => Xs, "defineDmmfProperty"), deserializeJsonObject: /* @__PURE__ */ __name(() => Ge, "deserializeJsonObject"), deserializeRawResult: /* @__PURE__ */ __name(() => Zn, "deserializeRawResult"), dmmfToRuntimeDataModel: /* @__PURE__ */ __name(() => Go, "dmmfToRuntimeDataModel"), empty: /* @__PURE__ */ __name(() => it.empty, "empty"), getPrismaClient: /* @__PURE__ */ __name(() => Jl, "getPrismaClient"), getRuntime: /* @__PURE__ */ __name(() => Hl, "getRuntime"), isAnyNull: /* @__PURE__ */ __name(() => Ee.isAnyNull, "isAnyNull"), isDbNull: /* @__PURE__ */ __name(() => Ee.isDbNull, "isDbNull"), isJsonNull: /* @__PURE__ */ __name(() => Ee.isJsonNull, "isJsonNull"), isObjectEnumValue: /* @__PURE__ */ __name(() => Ee.isObjectEnumValue, "isObjectEnumValue"), join: /* @__PURE__ */ __name(() => it.join, "join"), makeStrictEnum: /* @__PURE__ */ __name(() => Gl, "makeStrictEnum"), makeTypedQueryFactory: /* @__PURE__ */ __name(() => Zs, "makeTypedQueryFactory"), raw: /* @__PURE__ */ __name(() => it.raw, "raw"), serializeJsonQuery: /* @__PURE__ */ __name(() => fn, "serializeJsonQuery"), skip: /* @__PURE__ */ __name(() => mn, "skip"), sqltag: /* @__PURE__ */ __name(() => it.sql, "sqltag"), warnOnce: /* @__PURE__ */ __name(() => hi, "warnOnce") });
    module.exports = ec(cf);
    u();
    l();
    c();
    p();
    d();
    var si = {};
    Dt(si, { defineExtension: /* @__PURE__ */ __name(() => Bo, "defineExtension"), getExtensionContext: /* @__PURE__ */ __name(() => jo, "getExtensionContext") });
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Bo(t) {
      return typeof t == "function" ? t : (e) => e.$extends(t);
    }
    __name(Bo, "Bo");
    u();
    l();
    c();
    p();
    d();
    function jo(t) {
      return t;
    }
    __name(jo, "jo");
    var ai = {};
    Dt(ai, { validator: /* @__PURE__ */ __name(() => Qo, "validator") });
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Qo(...t) {
      return (e) => e;
    }
    __name(Qo, "Qo");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Ze = class {
      static {
        __name(this, "Ze");
      }
      _map = /* @__PURE__ */ new Map();
      get(e) {
        return this._map.get(e)?.value;
      }
      set(e, r) {
        this._map.set(e, { value: r });
      }
      getOrCreate(e, r) {
        let n = this._map.get(e);
        if (n) return n.value;
        let i = r();
        return this.set(e, i), i;
      }
    };
    u();
    l();
    c();
    p();
    d();
    function ct(t) {
      return t.substring(0, 1).toLowerCase() + t.substring(1);
    }
    __name(ct, "ct");
    u();
    l();
    c();
    p();
    d();
    function Jo(t, e) {
      let r = {};
      for (let n of t) {
        let i = n[e];
        r[i] = n;
      }
      return r;
    }
    __name(Jo, "Jo");
    u();
    l();
    c();
    p();
    d();
    function ur(t) {
      let e;
      return { get() {
        return e || (e = { value: t() }), e.value;
      } };
    }
    __name(ur, "ur");
    u();
    l();
    c();
    p();
    d();
    function Go(t) {
      return { models: ui(t.models), enums: ui(t.enums), types: ui(t.types) };
    }
    __name(Go, "Go");
    function ui(t) {
      let e = {};
      for (let { name: r, ...n } of t) e[r] = n;
      return e;
    }
    __name(ui, "ui");
    var Hs = require_dist();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var li;
    var Ho;
    var zo;
    var Wo;
    var Ko = true;
    typeof b < "u" && ({ FORCE_COLOR: li, NODE_DISABLE_COLORS: Ho, NO_COLOR: zo, TERM: Wo } = b.env || {}, Ko = b.stdout && b.stdout.isTTY);
    var dc = { enabled: !Ho && zo == null && Wo !== "dumb" && (li != null && li !== "0" || Ko) };
    function ne(t, e) {
      let r = new RegExp(`\\x1b\\[${e}m`, "g"), n = `\x1B[${t}m`, i = `\x1B[${e}m`;
      return function(o) {
        return !dc.enabled || o == null ? o : n + (~("" + o).indexOf(i) ? o.replace(r, i + n) : o) + i;
      };
    }
    __name(ne, "ne");
    var Xg = ne(0, 0);
    var Hr = ne(1, 22);
    var zr = ne(2, 22);
    var Zg = ne(3, 23);
    var Wr = ne(4, 24);
    var Yg = ne(7, 27);
    var eh = ne(8, 28);
    var th = ne(9, 29);
    var rh = ne(30, 39);
    var Ft = ne(31, 39);
    var Xo = ne(32, 39);
    var Zo = ne(33, 39);
    var Yo = ne(34, 39);
    var nh = ne(35, 39);
    var es = ne(36, 39);
    var ih = ne(37, 39);
    var ts = ne(90, 39);
    var oh = ne(90, 39);
    var sh = ne(40, 49);
    var ah = ne(41, 49);
    var uh = ne(42, 49);
    var lh = ne(43, 49);
    var ch = ne(44, 49);
    var ph = ne(45, 49);
    var dh = ne(46, 49);
    var mh = ne(47, 49);
    u();
    l();
    c();
    p();
    d();
    var mc = 100;
    var rs = ["green", "yellow", "blue", "magenta", "cyan", "red"];
    var lr = [];
    var ns = Date.now();
    var fc = 0;
    var ci = typeof b < "u" ? b.env : {};
    globalThis.DEBUG ??= ci.DEBUG ?? "";
    globalThis.DEBUG_COLORS ??= ci.DEBUG_COLORS ? ci.DEBUG_COLORS === "true" : true;
    var cr = { enable(t) {
      typeof t == "string" && (globalThis.DEBUG = t);
    }, disable() {
      let t = globalThis.DEBUG;
      return globalThis.DEBUG = "", t;
    }, enabled(t) {
      let e = globalThis.DEBUG.split(",").map((i) => i.replace(/[.+?^${}()|[\]\\]/g, "\\$&")), r = e.some((i) => i === "" || i[0] === "-" ? false : t.match(RegExp(i.split("*").join(".*") + "$"))), n = e.some((i) => i === "" || i[0] !== "-" ? false : t.match(RegExp(i.slice(1).split("*").join(".*") + "$")));
      return r && !n;
    }, log: /* @__PURE__ */ __name((...t) => {
      let [e, r, ...n] = t;
      (console.warn ?? console.log)(`${e} ${r}`, ...n);
    }, "log"), formatters: {} };
    function gc(t) {
      let e = { color: rs[fc++ % rs.length], enabled: cr.enabled(t), namespace: t, log: cr.log, extend: /* @__PURE__ */ __name(() => {
      }, "extend") }, r = /* @__PURE__ */ __name((...n) => {
        let { enabled: i, namespace: o, color: s, log: a } = e;
        if (n.length !== 0 && lr.push([o, ...n]), lr.length > mc && lr.shift(), cr.enabled(o) || i) {
          let m = n.map((E) => typeof E == "string" ? E : hc(E)), h = `+${Date.now() - ns}ms`;
          ns = Date.now(), a(o, ...m, h);
        }
      }, "r");
      return new Proxy(r, { get: /* @__PURE__ */ __name((n, i) => e[i], "get"), set: /* @__PURE__ */ __name((n, i, o) => e[i] = o, "set") });
    }
    __name(gc, "gc");
    var ye = new Proxy(gc, { get: /* @__PURE__ */ __name((t, e) => cr[e], "get"), set: /* @__PURE__ */ __name((t, e, r) => cr[e] = r, "set") });
    function hc(t, e = 2) {
      let r = /* @__PURE__ */ new Set();
      return JSON.stringify(t, (n, i) => {
        if (typeof i == "object" && i !== null) {
          if (r.has(i)) return "[Circular *]";
          r.add(i);
        } else if (typeof i == "bigint") return i.toString();
        return i;
      }, e);
    }
    __name(hc, "hc");
    function is(t = 7500) {
      let e = lr.map(([r, ...n]) => `${r} ${n.map((i) => typeof i == "string" ? i : JSON.stringify(i)).join(" ")}`).join(`
`);
      return e.length < t ? e : e.slice(-t);
    }
    __name(is, "is");
    function os() {
      lr.length = 0;
    }
    __name(os, "os");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function st(t, e) {
      throw new Error(e);
    }
    __name(st, "st");
    u();
    l();
    c();
    p();
    d();
    var ms = "prisma+postgres";
    var Zr = `${ms}:`;
    function fs(t) {
      return t?.toString().startsWith(`${Zr}//`) ?? false;
    }
    __name(fs, "fs");
    function pi(t) {
      if (!fs(t)) return false;
      let { host: e } = new URL(t);
      return e.includes("localhost") || e.includes("127.0.0.1") || e.includes("[::1]");
    }
    __name(pi, "pi");
    var fr = {};
    Dt(fr, { error: /* @__PURE__ */ __name(() => xc, "error"), info: /* @__PURE__ */ __name(() => bc, "info"), log: /* @__PURE__ */ __name(() => wc, "log"), query: /* @__PURE__ */ __name(() => Ec, "query"), should: /* @__PURE__ */ __name(() => ys, "should"), tags: /* @__PURE__ */ __name(() => mr, "tags"), warn: /* @__PURE__ */ __name(() => di, "warn") });
    u();
    l();
    c();
    p();
    d();
    var mr = { error: Ft("prisma:error"), warn: Zo("prisma:warn"), info: es("prisma:info"), query: Yo("prisma:query") };
    var ys = { warn: /* @__PURE__ */ __name(() => !b.env.PRISMA_DISABLE_WARNINGS, "warn") };
    function wc(...t) {
      console.log(...t);
    }
    __name(wc, "wc");
    function di(t, ...e) {
      ys.warn() && console.warn(`${mr.warn} ${t}`, ...e);
    }
    __name(di, "di");
    function bc(t, ...e) {
      console.info(`${mr.info} ${t}`, ...e);
    }
    __name(bc, "bc");
    function xc(t, ...e) {
      console.error(`${mr.error} ${t}`, ...e);
    }
    __name(xc, "xc");
    function Ec(t, ...e) {
      console.log(`${mr.query} ${t}`, ...e);
    }
    __name(Ec, "Ec");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function mi({ onlyFirst: t = false } = {}) {
      let r = ["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?(?:\\u0007|\\u001B\\u005C|\\u009C))", "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]))"].join("|");
      return new RegExp(r, t ? void 0 : "g");
    }
    __name(mi, "mi");
    var Pc = mi();
    function Ut(t) {
      if (typeof t != "string") throw new TypeError(`Expected a \`string\`, got \`${typeof t}\``);
      return t.replace(Pc, "");
    }
    __name(Ut, "Ut");
    u();
    l();
    c();
    p();
    d();
    function fi(t, e) {
      return Object.prototype.hasOwnProperty.call(t, e);
    }
    __name(fi, "fi");
    u();
    l();
    c();
    p();
    d();
    function en(t, e) {
      let r = {};
      for (let n of Object.keys(t)) r[n] = e(t[n], n);
      return r;
    }
    __name(en, "en");
    u();
    l();
    c();
    p();
    d();
    function gi(t, e) {
      if (t.length === 0) return;
      let r = t[0];
      for (let n = 1; n < t.length; n++) e(r, t[n]) < 0 && (r = t[n]);
      return r;
    }
    __name(gi, "gi");
    u();
    l();
    c();
    p();
    d();
    function gr(t, e) {
      Object.defineProperty(t, "name", { value: e, configurable: true });
    }
    __name(gr, "gr");
    u();
    l();
    c();
    p();
    d();
    var bs = /* @__PURE__ */ new Set();
    var hi = /* @__PURE__ */ __name((t, e, ...r) => {
      bs.has(t) || (bs.add(t), di(e, ...r));
    }, "hi");
    u();
    l();
    c();
    p();
    d();
    function Vt(t) {
      return t instanceof Date || Object.prototype.toString.call(t) === "[object Date]";
    }
    __name(Vt, "Vt");
    function qt(t) {
      return t.toString() !== "Invalid Date";
    }
    __name(qt, "qt");
    u();
    l();
    c();
    p();
    d();
    var xs = require_dist();
    function Bt(t) {
      return xs.Decimal.isDecimal(t) ? true : t !== null && typeof t == "object" && typeof t.s == "number" && typeof t.e == "number" && typeof t.toFixed == "function" && Array.isArray(t.d);
    }
    __name(Bt, "Bt");
    u();
    l();
    c();
    p();
    d();
    var Us = require_dist();
    u();
    l();
    c();
    p();
    d();
    var yr = {};
    Dt(yr, { ModelAction: /* @__PURE__ */ __name(() => hr, "ModelAction"), datamodelEnumToSchemaEnum: /* @__PURE__ */ __name(() => Tc, "datamodelEnumToSchemaEnum") });
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Tc(t) {
      return { name: t.name, values: t.values.map((e) => e.name) };
    }
    __name(Tc, "Tc");
    u();
    l();
    c();
    p();
    d();
    var hr = ((z) => (z.findUnique = "findUnique", z.findUniqueOrThrow = "findUniqueOrThrow", z.findFirst = "findFirst", z.findFirstOrThrow = "findFirstOrThrow", z.findMany = "findMany", z.create = "create", z.createMany = "createMany", z.createManyAndReturn = "createManyAndReturn", z.update = "update", z.updateMany = "updateMany", z.updateManyAndReturn = "updateManyAndReturn", z.upsert = "upsert", z.delete = "delete", z.deleteMany = "deleteMany", z.groupBy = "groupBy", z.count = "count", z.aggregate = "aggregate", z.findRaw = "findRaw", z.aggregateRaw = "aggregateRaw", z))(hr || {});
    var vc = Mt(hs());
    var Sc = { red: Ft, gray: ts, dim: zr, bold: Hr, underline: Wr, highlightSource: /* @__PURE__ */ __name((t) => t.highlight(), "highlightSource") };
    var Ac = { red: /* @__PURE__ */ __name((t) => t, "red"), gray: /* @__PURE__ */ __name((t) => t, "gray"), dim: /* @__PURE__ */ __name((t) => t, "dim"), bold: /* @__PURE__ */ __name((t) => t, "bold"), underline: /* @__PURE__ */ __name((t) => t, "underline"), highlightSource: /* @__PURE__ */ __name((t) => t, "highlightSource") };
    function Rc({ message: t, originalMethod: e, isPanic: r, callArguments: n }) {
      return { functionName: `prisma.${e}()`, message: t, isPanic: r ?? false, callArguments: n };
    }
    __name(Rc, "Rc");
    function Cc({ functionName: t, location: e, message: r, isPanic: n, contextLines: i, callArguments: o }, s) {
      let a = [""], m = e ? " in" : ":";
      if (n ? (a.push(s.red(`Oops, an unknown error occurred! This is ${s.bold("on us")}, you did nothing wrong.`)), a.push(s.red(`It occurred in the ${s.bold(`\`${t}\``)} invocation${m}`))) : a.push(s.red(`Invalid ${s.bold(`\`${t}\``)} invocation${m}`)), e && a.push(s.underline(Ic(e))), i) {
        a.push("");
        let h = [i.toString()];
        o && (h.push(o), h.push(s.dim(")"))), a.push(h.join("")), o && a.push("");
      } else a.push(""), o && a.push(o), a.push("");
      return a.push(r), a.join(`
`);
    }
    __name(Cc, "Cc");
    function Ic(t) {
      let e = [t.fileName];
      return t.lineNumber && e.push(String(t.lineNumber)), t.columnNumber && e.push(String(t.columnNumber)), e.join(":");
    }
    __name(Ic, "Ic");
    function tn(t) {
      let e = t.showColors ? Sc : Ac, r;
      return typeof $getTemplateParameters < "u" ? r = $getTemplateParameters(t, e) : r = Rc(t), Cc(r, e);
    }
    __name(tn, "tn");
    u();
    l();
    c();
    p();
    d();
    var Is = Mt(yi());
    u();
    l();
    c();
    p();
    d();
    function vs(t, e, r) {
      let n = Ss(t), i = kc(n), o = Nc(i);
      o ? rn(o, e, r) : e.addErrorMessage(() => "Unknown error");
    }
    __name(vs, "vs");
    function Ss(t) {
      return t.errors.flatMap((e) => e.kind === "Union" ? Ss(e) : [e]);
    }
    __name(Ss, "Ss");
    function kc(t) {
      let e = /* @__PURE__ */ new Map(), r = [];
      for (let n of t) {
        if (n.kind !== "InvalidArgumentType") {
          r.push(n);
          continue;
        }
        let i = `${n.selectionPath.join(".")}:${n.argumentPath.join(".")}`, o = e.get(i);
        o ? e.set(i, { ...n, argument: { ...n.argument, typeNames: Oc(o.argument.typeNames, n.argument.typeNames) } }) : e.set(i, n);
      }
      return r.push(...e.values()), r;
    }
    __name(kc, "kc");
    function Oc(t, e) {
      return [...new Set(t.concat(e))];
    }
    __name(Oc, "Oc");
    function Nc(t) {
      return gi(t, (e, r) => {
        let n = Ps(e), i = Ps(r);
        return n !== i ? n - i : Ts(e) - Ts(r);
      });
    }
    __name(Nc, "Nc");
    function Ps(t) {
      let e = 0;
      return Array.isArray(t.selectionPath) && (e += t.selectionPath.length), Array.isArray(t.argumentPath) && (e += t.argumentPath.length), e;
    }
    __name(Ps, "Ps");
    function Ts(t) {
      switch (t.kind) {
        case "InvalidArgumentValue":
        case "ValueTooLarge":
          return 20;
        case "InvalidArgumentType":
          return 10;
        case "RequiredArgumentMissing":
          return -10;
        default:
          return 0;
      }
    }
    __name(Ts, "Ts");
    u();
    l();
    c();
    p();
    d();
    var Me = class {
      static {
        __name(this, "Me");
      }
      constructor(e, r) {
        this.name = e;
        this.value = r;
      }
      isRequired = false;
      makeRequired() {
        return this.isRequired = true, this;
      }
      write(e) {
        let { colors: { green: r } } = e.context;
        e.addMarginSymbol(r(this.isRequired ? "+" : "?")), e.write(r(this.name)), this.isRequired || e.write(r("?")), e.write(r(": ")), typeof this.value == "string" ? e.write(r(this.value)) : e.write(this.value);
      }
    };
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    Rs();
    u();
    l();
    c();
    p();
    d();
    var jt = class {
      static {
        __name(this, "jt");
      }
      constructor(e = 0, r) {
        this.context = r;
        this.currentIndent = e;
      }
      lines = [];
      currentLine = "";
      currentIndent = 0;
      marginSymbol;
      afterNextNewLineCallback;
      write(e) {
        return typeof e == "string" ? this.currentLine += e : e.write(this), this;
      }
      writeJoined(e, r, n = (i, o) => o.write(i)) {
        let i = r.length - 1;
        for (let o = 0; o < r.length; o++) n(r[o], this), o !== i && this.write(e);
        return this;
      }
      writeLine(e) {
        return this.write(e).newLine();
      }
      newLine() {
        this.lines.push(this.indentedCurrentLine()), this.currentLine = "", this.marginSymbol = void 0;
        let e = this.afterNextNewLineCallback;
        return this.afterNextNewLineCallback = void 0, e?.(), this;
      }
      withIndent(e) {
        return this.indent(), e(this), this.unindent(), this;
      }
      afterNextNewline(e) {
        return this.afterNextNewLineCallback = e, this;
      }
      indent() {
        return this.currentIndent++, this;
      }
      unindent() {
        return this.currentIndent > 0 && this.currentIndent--, this;
      }
      addMarginSymbol(e) {
        return this.marginSymbol = e, this;
      }
      toString() {
        return this.lines.concat(this.indentedCurrentLine()).join(`
`);
      }
      getCurrentLineLength() {
        return this.currentLine.length;
      }
      indentedCurrentLine() {
        let e = this.currentLine.padStart(this.currentLine.length + 2 * this.currentIndent);
        return this.marginSymbol ? this.marginSymbol + e.slice(1) : e;
      }
    };
    As();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var nn = class {
      static {
        __name(this, "nn");
      }
      constructor(e) {
        this.value = e;
      }
      write(e) {
        e.write(this.value);
      }
      markAsError() {
        this.value.markAsError();
      }
    };
    u();
    l();
    c();
    p();
    d();
    var on = /* @__PURE__ */ __name((t) => t, "on");
    var sn = { bold: on, red: on, green: on, dim: on, enabled: false };
    var Cs = { bold: Hr, red: Ft, green: Xo, dim: zr, enabled: true };
    var Qt = { write(t) {
      t.writeLine(",");
    } };
    u();
    l();
    c();
    p();
    d();
    var Ye = class {
      static {
        __name(this, "Ye");
      }
      constructor(e) {
        this.contents = e;
      }
      isUnderlined = false;
      color = /* @__PURE__ */ __name((e) => e, "color");
      underline() {
        return this.isUnderlined = true, this;
      }
      setColor(e) {
        return this.color = e, this;
      }
      write(e) {
        let r = e.getCurrentLineLength();
        e.write(this.color(this.contents)), this.isUnderlined && e.afterNextNewline(() => {
          e.write(" ".repeat(r)).writeLine(this.color("~".repeat(this.contents.length)));
        });
      }
    };
    u();
    l();
    c();
    p();
    d();
    var pt = class {
      static {
        __name(this, "pt");
      }
      hasError = false;
      markAsError() {
        return this.hasError = true, this;
      }
    };
    var Jt = class extends pt {
      static {
        __name(this, "Jt");
      }
      items = [];
      addItem(e) {
        return this.items.push(new nn(e)), this;
      }
      getField(e) {
        return this.items[e];
      }
      getPrintWidth() {
        return this.items.length === 0 ? 2 : Math.max(...this.items.map((r) => r.value.getPrintWidth())) + 2;
      }
      write(e) {
        if (this.items.length === 0) {
          this.writeEmpty(e);
          return;
        }
        this.writeWithItems(e);
      }
      writeEmpty(e) {
        let r = new Ye("[]");
        this.hasError && r.setColor(e.context.colors.red).underline(), e.write(r);
      }
      writeWithItems(e) {
        let { colors: r } = e.context;
        e.writeLine("[").withIndent(() => e.writeJoined(Qt, this.items).newLine()).write("]"), this.hasError && e.afterNextNewline(() => {
          e.writeLine(r.red("~".repeat(this.getPrintWidth())));
        });
      }
      asObject() {
      }
    };
    var Gt = class t extends pt {
      static {
        __name(this, "t");
      }
      fields = {};
      suggestions = [];
      addField(e) {
        this.fields[e.name] = e;
      }
      addSuggestion(e) {
        this.suggestions.push(e);
      }
      getField(e) {
        return this.fields[e];
      }
      getDeepField(e) {
        let [r, ...n] = e, i = this.getField(r);
        if (!i) return;
        let o = i;
        for (let s of n) {
          let a;
          if (o.value instanceof t ? a = o.value.getField(s) : o.value instanceof Jt && (a = o.value.getField(Number(s))), !a) return;
          o = a;
        }
        return o;
      }
      getDeepFieldValue(e) {
        return e.length === 0 ? this : this.getDeepField(e)?.value;
      }
      hasField(e) {
        return !!this.getField(e);
      }
      removeAllFields() {
        this.fields = {};
      }
      removeField(e) {
        delete this.fields[e];
      }
      getFields() {
        return this.fields;
      }
      isEmpty() {
        return Object.keys(this.fields).length === 0;
      }
      getFieldValue(e) {
        return this.getField(e)?.value;
      }
      getDeepSubSelectionValue(e) {
        let r = this;
        for (let n of e) {
          if (!(r instanceof t)) return;
          let i = r.getSubSelectionValue(n);
          if (!i) return;
          r = i;
        }
        return r;
      }
      getDeepSelectionParent(e) {
        let r = this.getSelectionParent();
        if (!r) return;
        let n = r;
        for (let i of e) {
          let o = n.value.getFieldValue(i);
          if (!o || !(o instanceof t)) return;
          let s = o.getSelectionParent();
          if (!s) return;
          n = s;
        }
        return n;
      }
      getSelectionParent() {
        let e = this.getField("select")?.value.asObject();
        if (e) return { kind: "select", value: e };
        let r = this.getField("include")?.value.asObject();
        if (r) return { kind: "include", value: r };
      }
      getSubSelectionValue(e) {
        return this.getSelectionParent()?.value.fields[e].value;
      }
      getPrintWidth() {
        let e = Object.values(this.fields);
        return e.length == 0 ? 2 : Math.max(...e.map((n) => n.getPrintWidth())) + 2;
      }
      write(e) {
        let r = Object.values(this.fields);
        if (r.length === 0 && this.suggestions.length === 0) {
          this.writeEmpty(e);
          return;
        }
        this.writeWithContents(e, r);
      }
      asObject() {
        return this;
      }
      writeEmpty(e) {
        let r = new Ye("{}");
        this.hasError && r.setColor(e.context.colors.red).underline(), e.write(r);
      }
      writeWithContents(e, r) {
        e.writeLine("{").withIndent(() => {
          e.writeJoined(Qt, [...r, ...this.suggestions]).newLine();
        }), e.write("}"), this.hasError && e.afterNextNewline(() => {
          e.writeLine(e.context.colors.red("~".repeat(this.getPrintWidth())));
        });
      }
    };
    u();
    l();
    c();
    p();
    d();
    var we = class extends pt {
      static {
        __name(this, "we");
      }
      constructor(r) {
        super();
        this.text = r;
      }
      getPrintWidth() {
        return this.text.length;
      }
      write(r) {
        let n = new Ye(this.text);
        this.hasError && n.underline().setColor(r.context.colors.red), r.write(n);
      }
      asObject() {
      }
    };
    u();
    l();
    c();
    p();
    d();
    var wr = class {
      static {
        __name(this, "wr");
      }
      fields = [];
      addField(e, r) {
        return this.fields.push({ write(n) {
          let { green: i, dim: o } = n.context.colors;
          n.write(i(o(`${e}: ${r}`))).addMarginSymbol(i(o("+")));
        } }), this;
      }
      write(e) {
        let { colors: { green: r } } = e.context;
        e.writeLine(r("{")).withIndent(() => {
          e.writeJoined(Qt, this.fields).newLine();
        }).write(r("}")).addMarginSymbol(r("+"));
      }
    };
    function rn(t, e, r) {
      switch (t.kind) {
        case "MutuallyExclusiveFields":
          Dc(t, e);
          break;
        case "IncludeOnScalar":
          Mc(t, e);
          break;
        case "EmptySelection":
          _c(t, e, r);
          break;
        case "UnknownSelectionField":
          Uc(t, e);
          break;
        case "InvalidSelectionValue":
          Vc(t, e);
          break;
        case "UnknownArgument":
          qc(t, e);
          break;
        case "UnknownInputField":
          Bc(t, e);
          break;
        case "RequiredArgumentMissing":
          jc(t, e);
          break;
        case "InvalidArgumentType":
          Qc(t, e);
          break;
        case "InvalidArgumentValue":
          Jc(t, e);
          break;
        case "ValueTooLarge":
          Gc(t, e);
          break;
        case "SomeFieldsMissing":
          Hc(t, e);
          break;
        case "TooManyFieldsGiven":
          zc(t, e);
          break;
        case "Union":
          vs(t, e, r);
          break;
        default:
          throw new Error("not implemented: " + t.kind);
      }
    }
    __name(rn, "rn");
    function Dc(t, e) {
      let r = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      r && (r.getField(t.firstField)?.markAsError(), r.getField(t.secondField)?.markAsError()), e.addErrorMessage((n) => `Please ${n.bold("either")} use ${n.green(`\`${t.firstField}\``)} or ${n.green(`\`${t.secondField}\``)}, but ${n.red("not both")} at the same time.`);
    }
    __name(Dc, "Dc");
    function Mc(t, e) {
      let [r, n] = Ht(t.selectionPath), i = t.outputType, o = e.arguments.getDeepSelectionParent(r)?.value;
      if (o && (o.getField(n)?.markAsError(), i)) for (let s of i.fields) s.isRelation && o.addSuggestion(new Me(s.name, "true"));
      e.addErrorMessage((s) => {
        let a = `Invalid scalar field ${s.red(`\`${n}\``)} for ${s.bold("include")} statement`;
        return i ? a += ` on model ${s.bold(i.name)}. ${br(s)}` : a += ".", a += `
Note that ${s.bold("include")} statements only accept relation fields.`, a;
      });
    }
    __name(Mc, "Mc");
    function _c(t, e, r) {
      let n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      if (n) {
        let i = n.getField("omit")?.value.asObject();
        if (i) {
          Lc(t, e, i);
          return;
        }
        if (n.hasField("select")) {
          Fc(t, e);
          return;
        }
      }
      if (r?.[ct(t.outputType.name)]) {
        $c(t, e);
        return;
      }
      e.addErrorMessage(() => `Unknown field at "${t.selectionPath.join(".")} selection"`);
    }
    __name(_c, "_c");
    function Lc(t, e, r) {
      r.removeAllFields();
      for (let n of t.outputType.fields) r.addSuggestion(new Me(n.name, "false"));
      e.addErrorMessage((n) => `The ${n.red("omit")} statement includes every field of the model ${n.bold(t.outputType.name)}. At least one field must be included in the result`);
    }
    __name(Lc, "Lc");
    function Fc(t, e) {
      let r = t.outputType, n = e.arguments.getDeepSelectionParent(t.selectionPath)?.value, i = n?.isEmpty() ?? false;
      n && (n.removeAllFields(), Ns(n, r)), e.addErrorMessage((o) => i ? `The ${o.red("`select`")} statement for type ${o.bold(r.name)} must not be empty. ${br(o)}` : `The ${o.red("`select`")} statement for type ${o.bold(r.name)} needs ${o.bold("at least one truthy value")}.`);
    }
    __name(Fc, "Fc");
    function $c(t, e) {
      let r = new wr();
      for (let i of t.outputType.fields) i.isRelation || r.addField(i.name, "false");
      let n = new Me("omit", r).makeRequired();
      if (t.selectionPath.length === 0) e.arguments.addSuggestion(n);
      else {
        let [i, o] = Ht(t.selectionPath), a = e.arguments.getDeepSelectionParent(i)?.value.asObject()?.getField(o);
        if (a) {
          let m = a?.value.asObject() ?? new Gt();
          m.addSuggestion(n), a.value = m;
        }
      }
      e.addErrorMessage((i) => `The global ${i.red("omit")} configuration excludes every field of the model ${i.bold(t.outputType.name)}. At least one field must be included in the result`);
    }
    __name($c, "$c");
    function Uc(t, e) {
      let r = Ds(t.selectionPath, e);
      if (r.parentKind !== "unknown") {
        r.field.markAsError();
        let n = r.parent;
        switch (r.parentKind) {
          case "select":
            Ns(n, t.outputType);
            break;
          case "include":
            Wc(n, t.outputType);
            break;
          case "omit":
            Kc(n, t.outputType);
            break;
        }
      }
      e.addErrorMessage((n) => {
        let i = [`Unknown field ${n.red(`\`${r.fieldName}\``)}`];
        return r.parentKind !== "unknown" && i.push(`for ${n.bold(r.parentKind)} statement`), i.push(`on model ${n.bold(`\`${t.outputType.name}\``)}.`), i.push(br(n)), i.join(" ");
      });
    }
    __name(Uc, "Uc");
    function Vc(t, e) {
      let r = Ds(t.selectionPath, e);
      r.parentKind !== "unknown" && r.field.value.markAsError(), e.addErrorMessage((n) => `Invalid value for selection field \`${n.red(r.fieldName)}\`: ${t.underlyingError}`);
    }
    __name(Vc, "Vc");
    function qc(t, e) {
      let r = t.argumentPath[0], n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      n && (n.getField(r)?.markAsError(), Xc(n, t.arguments)), e.addErrorMessage((i) => ks(i, r, t.arguments.map((o) => o.name)));
    }
    __name(qc, "qc");
    function Bc(t, e) {
      let [r, n] = Ht(t.argumentPath), i = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      if (i) {
        i.getDeepField(t.argumentPath)?.markAsError();
        let o = i.getDeepFieldValue(r)?.asObject();
        o && Ms(o, t.inputType);
      }
      e.addErrorMessage((o) => ks(o, n, t.inputType.fields.map((s) => s.name)));
    }
    __name(Bc, "Bc");
    function ks(t, e, r) {
      let n = [`Unknown argument \`${t.red(e)}\`.`], i = Yc(e, r);
      return i && n.push(`Did you mean \`${t.green(i)}\`?`), r.length > 0 && n.push(br(t)), n.join(" ");
    }
    __name(ks, "ks");
    function jc(t, e) {
      let r;
      e.addErrorMessage((m) => r?.value instanceof we && r.value.text === "null" ? `Argument \`${m.green(o)}\` must not be ${m.red("null")}.` : `Argument \`${m.green(o)}\` is missing.`);
      let n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      if (!n) return;
      let [i, o] = Ht(t.argumentPath), s = new wr(), a = n.getDeepFieldValue(i)?.asObject();
      if (a) {
        if (r = a.getField(o), r && a.removeField(o), t.inputTypes.length === 1 && t.inputTypes[0].kind === "object") {
          for (let m of t.inputTypes[0].fields) s.addField(m.name, m.typeNames.join(" | "));
          a.addSuggestion(new Me(o, s).makeRequired());
        } else {
          let m = t.inputTypes.map(Os).join(" | ");
          a.addSuggestion(new Me(o, m).makeRequired());
        }
        if (t.dependentArgumentPath) {
          n.getDeepField(t.dependentArgumentPath)?.markAsError();
          let [, m] = Ht(t.dependentArgumentPath);
          e.addErrorMessage((h) => `Argument \`${h.green(o)}\` is required because argument \`${h.green(m)}\` was provided.`);
        }
      }
    }
    __name(jc, "jc");
    function Os(t) {
      return t.kind === "list" ? `${Os(t.elementType)}[]` : t.name;
    }
    __name(Os, "Os");
    function Qc(t, e) {
      let r = t.argument.name, n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      n && n.getDeepFieldValue(t.argumentPath)?.markAsError(), e.addErrorMessage((i) => {
        let o = an("or", t.argument.typeNames.map((s) => i.green(s)));
        return `Argument \`${i.bold(r)}\`: Invalid value provided. Expected ${o}, provided ${i.red(t.inferredType)}.`;
      });
    }
    __name(Qc, "Qc");
    function Jc(t, e) {
      let r = t.argument.name, n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      n && n.getDeepFieldValue(t.argumentPath)?.markAsError(), e.addErrorMessage((i) => {
        let o = [`Invalid value for argument \`${i.bold(r)}\``];
        if (t.underlyingError && o.push(`: ${t.underlyingError}`), o.push("."), t.argument.typeNames.length > 0) {
          let s = an("or", t.argument.typeNames.map((a) => i.green(a)));
          o.push(` Expected ${s}.`);
        }
        return o.join("");
      });
    }
    __name(Jc, "Jc");
    function Gc(t, e) {
      let r = t.argument.name, n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject(), i;
      if (n) {
        let s = n.getDeepField(t.argumentPath)?.value;
        s?.markAsError(), s instanceof we && (i = s.text);
      }
      e.addErrorMessage((o) => {
        let s = ["Unable to fit value"];
        return i && s.push(o.red(i)), s.push(`into a 64-bit signed integer for field \`${o.bold(r)}\``), s.join(" ");
      });
    }
    __name(Gc, "Gc");
    function Hc(t, e) {
      let r = t.argumentPath[t.argumentPath.length - 1], n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject();
      if (n) {
        let i = n.getDeepFieldValue(t.argumentPath)?.asObject();
        i && Ms(i, t.inputType);
      }
      e.addErrorMessage((i) => {
        let o = [`Argument \`${i.bold(r)}\` of type ${i.bold(t.inputType.name)} needs`];
        return t.constraints.minFieldCount === 1 ? t.constraints.requiredFields ? o.push(`${i.green("at least one of")} ${an("or", t.constraints.requiredFields.map((s) => `\`${i.bold(s)}\``))} arguments.`) : o.push(`${i.green("at least one")} argument.`) : o.push(`${i.green(`at least ${t.constraints.minFieldCount}`)} arguments.`), o.push(br(i)), o.join(" ");
      });
    }
    __name(Hc, "Hc");
    function zc(t, e) {
      let r = t.argumentPath[t.argumentPath.length - 1], n = e.arguments.getDeepSubSelectionValue(t.selectionPath)?.asObject(), i = [];
      if (n) {
        let o = n.getDeepFieldValue(t.argumentPath)?.asObject();
        o && (o.markAsError(), i = Object.keys(o.getFields()));
      }
      e.addErrorMessage((o) => {
        let s = [`Argument \`${o.bold(r)}\` of type ${o.bold(t.inputType.name)} needs`];
        return t.constraints.minFieldCount === 1 && t.constraints.maxFieldCount == 1 ? s.push(`${o.green("exactly one")} argument,`) : t.constraints.maxFieldCount == 1 ? s.push(`${o.green("at most one")} argument,`) : s.push(`${o.green(`at most ${t.constraints.maxFieldCount}`)} arguments,`), s.push(`but you provided ${an("and", i.map((a) => o.red(a)))}. Please choose`), t.constraints.maxFieldCount === 1 ? s.push("one.") : s.push(`${t.constraints.maxFieldCount}.`), s.join(" ");
      });
    }
    __name(zc, "zc");
    function Ns(t, e) {
      for (let r of e.fields) t.hasField(r.name) || t.addSuggestion(new Me(r.name, "true"));
    }
    __name(Ns, "Ns");
    function Wc(t, e) {
      for (let r of e.fields) r.isRelation && !t.hasField(r.name) && t.addSuggestion(new Me(r.name, "true"));
    }
    __name(Wc, "Wc");
    function Kc(t, e) {
      for (let r of e.fields) !t.hasField(r.name) && !r.isRelation && t.addSuggestion(new Me(r.name, "true"));
    }
    __name(Kc, "Kc");
    function Xc(t, e) {
      for (let r of e) t.hasField(r.name) || t.addSuggestion(new Me(r.name, r.typeNames.join(" | ")));
    }
    __name(Xc, "Xc");
    function Ds(t, e) {
      let [r, n] = Ht(t), i = e.arguments.getDeepSubSelectionValue(r)?.asObject();
      if (!i) return { parentKind: "unknown", fieldName: n };
      let o = i.getFieldValue("select")?.asObject(), s = i.getFieldValue("include")?.asObject(), a = i.getFieldValue("omit")?.asObject(), m = o?.getField(n);
      return o && m ? { parentKind: "select", parent: o, field: m, fieldName: n } : (m = s?.getField(n), s && m ? { parentKind: "include", field: m, parent: s, fieldName: n } : (m = a?.getField(n), a && m ? { parentKind: "omit", field: m, parent: a, fieldName: n } : { parentKind: "unknown", fieldName: n }));
    }
    __name(Ds, "Ds");
    function Ms(t, e) {
      if (e.kind === "object") for (let r of e.fields) t.hasField(r.name) || t.addSuggestion(new Me(r.name, r.typeNames.join(" | ")));
    }
    __name(Ms, "Ms");
    function Ht(t) {
      let e = [...t], r = e.pop();
      if (!r) throw new Error("unexpected empty path");
      return [e, r];
    }
    __name(Ht, "Ht");
    function br({ green: t, enabled: e }) {
      return "Available options are " + (e ? `listed in ${t("green")}` : "marked with ?") + ".";
    }
    __name(br, "br");
    function an(t, e) {
      if (e.length === 1) return e[0];
      let r = [...e], n = r.pop();
      return `${r.join(", ")} ${t} ${n}`;
    }
    __name(an, "an");
    var Zc = 3;
    function Yc(t, e) {
      let r = 1 / 0, n;
      for (let i of e) {
        let o = (0, Is.default)(t, i);
        o > Zc || o < r && (r = o, n = i);
      }
      return n;
    }
    __name(Yc, "Yc");
    u();
    l();
    c();
    p();
    d();
    var Ls = require_dist();
    u();
    l();
    c();
    p();
    d();
    var xr = class {
      static {
        __name(this, "xr");
      }
      modelName;
      name;
      typeName;
      isList;
      isEnum;
      constructor(e, r, n, i, o) {
        this.modelName = e, this.name = r, this.typeName = n, this.isList = i, this.isEnum = o;
      }
      _toGraphQLInputType() {
        let e = this.isList ? "List" : "", r = this.isEnum ? "Enum" : "";
        return `${e}${r}${this.typeName}FieldRefInput<${this.modelName}>`;
      }
    };
    function zt(t) {
      return t instanceof xr;
    }
    __name(zt, "zt");
    u();
    l();
    c();
    p();
    d();
    var _s = ": ";
    var un = class {
      static {
        __name(this, "un");
      }
      constructor(e, r) {
        this.name = e;
        this.value = r;
      }
      hasError = false;
      markAsError() {
        this.hasError = true;
      }
      getPrintWidth() {
        return this.name.length + this.value.getPrintWidth() + _s.length;
      }
      write(e) {
        let r = new Ye(this.name);
        this.hasError && r.underline().setColor(e.context.colors.red), e.write(r).write(_s).write(this.value);
      }
    };
    var bi = class {
      static {
        __name(this, "bi");
      }
      arguments;
      errorMessages = [];
      constructor(e) {
        this.arguments = e;
      }
      write(e) {
        e.write(this.arguments);
      }
      addErrorMessage(e) {
        this.errorMessages.push(e);
      }
      renderAllMessages(e) {
        return this.errorMessages.map((r) => r(e)).join(`
`);
      }
    };
    function Wt(t) {
      return new bi(Fs(t));
    }
    __name(Wt, "Wt");
    function Fs(t) {
      let e = new Gt();
      for (let [r, n] of Object.entries(t)) {
        let i = new un(r, $s(n));
        e.addField(i);
      }
      return e;
    }
    __name(Fs, "Fs");
    function $s(t) {
      if (typeof t == "string") return new we(JSON.stringify(t));
      if (typeof t == "number" || typeof t == "boolean") return new we(String(t));
      if (typeof t == "bigint") return new we(`${t}n`);
      if (t === null) return new we("null");
      if (t === void 0) return new we("undefined");
      if (Bt(t)) return new we(`new Prisma.Decimal("${t.toFixed()}")`);
      if (t instanceof Uint8Array) return w.isBuffer(t) ? new we(`Buffer.alloc(${t.byteLength})`) : new we(`new Uint8Array(${t.byteLength})`);
      if (t instanceof Date) {
        let e = qt(t) ? t.toISOString() : "Invalid Date";
        return new we(`new Date("${e}")`);
      }
      return (0, Ls.isObjectEnumValue)(t) ? new we(`Prisma.${t._getName()}`) : zt(t) ? new we(`prisma.${ct(t.modelName)}.$fields.${t.name}`) : Array.isArray(t) ? ep(t) : typeof t == "object" ? Fs(t) : new we(Object.prototype.toString.call(t));
    }
    __name($s, "$s");
    function ep(t) {
      let e = new Jt();
      for (let r of t) e.addItem($s(r));
      return e;
    }
    __name(ep, "ep");
    function ln(t, e) {
      let r = e === "pretty" ? Cs : sn, n = t.renderAllMessages(r), i = new jt(0, { colors: r }).write(t).toString();
      return { message: n, args: i };
    }
    __name(ln, "ln");
    function cn({ args: t, errors: e, errorFormat: r, callsite: n, originalMethod: i, clientVersion: o, globalOmit: s }) {
      let a = Wt(t);
      for (let N of e) rn(N, a, s);
      let { message: m, args: h } = ln(a, r), E = tn({ message: m, callsite: n, originalMethod: i, showColors: r === "pretty", callArguments: h });
      throw new Us.PrismaClientValidationError(E, { clientVersion: o });
    }
    __name(cn, "cn");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function et(t) {
      return t.replace(/^./, (e) => e.toLowerCase());
    }
    __name(et, "et");
    u();
    l();
    c();
    p();
    d();
    function qs(t, e, r) {
      let n = et(r);
      return !e.result || !(e.result.$allModels || e.result[n]) ? t : tp({ ...t, ...Vs(e.name, t, e.result.$allModels), ...Vs(e.name, t, e.result[n]) });
    }
    __name(qs, "qs");
    function tp(t) {
      let e = new Ze(), r = /* @__PURE__ */ __name((n, i) => e.getOrCreate(n, () => i.has(n) ? [n] : (i.add(n), t[n] ? t[n].needs.flatMap((o) => r(o, i)) : [n])), "r");
      return en(t, (n) => ({ ...n, needs: r(n.name, /* @__PURE__ */ new Set()) }));
    }
    __name(tp, "tp");
    function Vs(t, e, r) {
      return r ? en(r, ({ needs: n, compute: i }, o) => ({ name: o, needs: n ? Object.keys(n).filter((s) => n[s]) : [], compute: rp(e, o, i) })) : {};
    }
    __name(Vs, "Vs");
    function rp(t, e, r) {
      let n = t?.[e]?.compute;
      return n ? (i, o) => r({ ...i, [e]: n(i, o) }, o) : r;
    }
    __name(rp, "rp");
    function Bs(t, e) {
      if (!e) return t;
      let r = { ...t };
      for (let n of Object.values(e)) if (t[n.name]) for (let i of n.needs) r[i] = true;
      return r;
    }
    __name(Bs, "Bs");
    function js(t, e) {
      if (!e) return t;
      let r = { ...t };
      for (let n of Object.values(e)) if (!t[n.name]) for (let i of n.needs) delete r[i];
      return r;
    }
    __name(js, "js");
    var pn = class {
      static {
        __name(this, "pn");
      }
      constructor(e, r) {
        this.extension = e;
        this.previous = r;
      }
      computedFieldsCache = new Ze();
      modelExtensionsCache = new Ze();
      queryCallbacksCache = new Ze();
      clientExtensions = ur(() => this.extension.client ? { ...this.previous?.getAllClientExtensions(), ...this.extension.client } : this.previous?.getAllClientExtensions());
      batchCallbacks = ur(() => {
        let e = this.previous?.getAllBatchQueryCallbacks() ?? [], r = this.extension.query?.$__internalBatch;
        return r ? e.concat(r) : e;
      });
      getAllComputedFields(e) {
        return this.computedFieldsCache.getOrCreate(e, () => qs(this.previous?.getAllComputedFields(e), this.extension, e));
      }
      getAllClientExtensions() {
        return this.clientExtensions.get();
      }
      getAllModelExtensions(e) {
        return this.modelExtensionsCache.getOrCreate(e, () => {
          let r = et(e);
          return !this.extension.model || !(this.extension.model[r] || this.extension.model.$allModels) ? this.previous?.getAllModelExtensions(e) : { ...this.previous?.getAllModelExtensions(e), ...this.extension.model.$allModels, ...this.extension.model[r] };
        });
      }
      getAllQueryCallbacks(e, r) {
        return this.queryCallbacksCache.getOrCreate(`${e}:${r}`, () => {
          let n = this.previous?.getAllQueryCallbacks(e, r) ?? [], i = [], o = this.extension.query;
          return !o || !(o[e] || o.$allModels || o[r] || o.$allOperations) ? n : (o[e] !== void 0 && (o[e][r] !== void 0 && i.push(o[e][r]), o[e].$allOperations !== void 0 && i.push(o[e].$allOperations)), e !== "$none" && o.$allModels !== void 0 && (o.$allModels[r] !== void 0 && i.push(o.$allModels[r]), o.$allModels.$allOperations !== void 0 && i.push(o.$allModels.$allOperations)), o[r] !== void 0 && i.push(o[r]), o.$allOperations !== void 0 && i.push(o.$allOperations), n.concat(i));
        });
      }
      getAllBatchQueryCallbacks() {
        return this.batchCallbacks.get();
      }
    };
    var Kt = class t {
      static {
        __name(this, "t");
      }
      constructor(e) {
        this.head = e;
      }
      static empty() {
        return new t();
      }
      static single(e) {
        return new t(new pn(e));
      }
      isEmpty() {
        return this.head === void 0;
      }
      append(e) {
        return new t(new pn(e, this.head));
      }
      getAllComputedFields(e) {
        return this.head?.getAllComputedFields(e);
      }
      getAllClientExtensions() {
        return this.head?.getAllClientExtensions();
      }
      getAllModelExtensions(e) {
        return this.head?.getAllModelExtensions(e);
      }
      getAllQueryCallbacks(e, r) {
        return this.head?.getAllQueryCallbacks(e, r) ?? [];
      }
      getAllBatchQueryCallbacks() {
        return this.head?.getAllBatchQueryCallbacks() ?? [];
      }
    };
    u();
    l();
    c();
    p();
    d();
    var dn = class {
      static {
        __name(this, "dn");
      }
      constructor(e) {
        this.name = e;
      }
    };
    function Qs(t) {
      return t instanceof dn;
    }
    __name(Qs, "Qs");
    function Js(t) {
      return new dn(t);
    }
    __name(Js, "Js");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Gs = /* @__PURE__ */ Symbol();
    var Er = class {
      static {
        __name(this, "Er");
      }
      constructor(e) {
        if (e !== Gs) throw new Error("Skip instance can not be constructed directly");
      }
      ifUndefined(e) {
        return e === void 0 ? mn : e;
      }
    };
    var mn = new Er(Gs);
    function $e(t) {
      return t instanceof Er;
    }
    __name($e, "$e");
    var np = { findUnique: "findUnique", findUniqueOrThrow: "findUniqueOrThrow", findFirst: "findFirst", findFirstOrThrow: "findFirstOrThrow", findMany: "findMany", count: "aggregate", create: "createOne", createMany: "createMany", createManyAndReturn: "createManyAndReturn", update: "updateOne", updateMany: "updateMany", updateManyAndReturn: "updateManyAndReturn", upsert: "upsertOne", delete: "deleteOne", deleteMany: "deleteMany", executeRaw: "executeRaw", queryRaw: "queryRaw", aggregate: "aggregate", groupBy: "groupBy", runCommandRaw: "runCommandRaw", findRaw: "findRaw", aggregateRaw: "aggregateRaw" };
    var zs = "explicitly `undefined` values are not allowed";
    function fn({ modelName: t, action: e, args: r, runtimeDataModel: n, extensions: i = Kt.empty(), callsite: o, clientMethod: s, errorFormat: a, clientVersion: m, previewFeatures: h, globalOmit: E, wrapRawValues: N }) {
      let $ = new xi({ runtimeDataModel: n, modelName: t, action: e, rootArgs: r, callsite: o, extensions: i, selectionPath: [], argumentPath: [], originalMethod: s, errorFormat: a, clientVersion: m, previewFeatures: h, globalOmit: E, wrapRawValues: N });
      return { modelName: t, action: np[e], query: Pr(r, $) };
    }
    __name(fn, "fn");
    function Pr({ select: t, include: e, ...r } = {}, n) {
      let i = r.omit;
      return delete r.omit, { arguments: Ks(r, n), selection: ip(t, e, i, n) };
    }
    __name(Pr, "Pr");
    function ip(t, e, r, n) {
      return t ? (e ? n.throwValidationError({ kind: "MutuallyExclusiveFields", firstField: "include", secondField: "select", selectionPath: n.getSelectionPath() }) : r && n.throwValidationError({ kind: "MutuallyExclusiveFields", firstField: "omit", secondField: "select", selectionPath: n.getSelectionPath() }), up(t, n)) : op(n, e, r);
    }
    __name(ip, "ip");
    function op(t, e, r) {
      let n = {};
      return t.modelOrType && !t.isRawAction() && (n.$composites = true, n.$scalars = true), e && sp(n, e, t), ap(n, r, t), n;
    }
    __name(op, "op");
    function sp(t, e, r) {
      for (let [n, i] of Object.entries(e)) {
        if ($e(i)) continue;
        let o = r.nestSelection(n);
        if (Ei(i, o), i === false || i === void 0) {
          t[n] = false;
          continue;
        }
        let s = r.findField(n);
        if (s && s.kind !== "object" && r.throwValidationError({ kind: "IncludeOnScalar", selectionPath: r.getSelectionPath().concat(n), outputType: r.getOutputTypeDescription() }), s) {
          t[n] = Pr(i === true ? {} : i, o);
          continue;
        }
        if (i === true) {
          t[n] = true;
          continue;
        }
        t[n] = Pr(i, o);
      }
    }
    __name(sp, "sp");
    function ap(t, e, r) {
      let n = r.getComputedFields(), i = { ...r.getGlobalOmit(), ...e }, o = js(i, n);
      for (let [s, a] of Object.entries(o)) {
        if ($e(a)) continue;
        Ei(a, r.nestSelection(s));
        let m = r.findField(s);
        n?.[s] && !m || (t[s] = !a);
      }
    }
    __name(ap, "ap");
    function up(t, e) {
      let r = {}, n = e.getComputedFields(), i = Bs(t, n);
      for (let [o, s] of Object.entries(i)) {
        if ($e(s)) continue;
        let a = e.nestSelection(o);
        Ei(s, a);
        let m = e.findField(o);
        if (!(n?.[o] && !m)) {
          if (s === false || s === void 0 || $e(s)) {
            r[o] = false;
            continue;
          }
          if (s === true) {
            m?.kind === "object" ? r[o] = Pr({}, a) : r[o] = true;
            continue;
          }
          r[o] = Pr(s, a);
        }
      }
      return r;
    }
    __name(up, "up");
    function Ws(t, e) {
      if (t === null) return null;
      if (typeof t == "string" || typeof t == "number" || typeof t == "boolean") return t;
      if (typeof t == "bigint") return { $type: "BigInt", value: String(t) };
      if (Vt(t)) {
        if (qt(t)) return { $type: "DateTime", value: t.toISOString() };
        e.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: e.getSelectionPath(), argumentPath: e.getArgumentPath(), argument: { name: e.getArgumentName(), typeNames: ["Date"] }, underlyingError: "Provided Date object is invalid" });
      }
      if (Qs(t)) return { $type: "Param", value: t.name };
      if (zt(t)) return { $type: "FieldRef", value: { _ref: t.name, _container: t.modelName } };
      if (Array.isArray(t)) return lp(t, e);
      if (ArrayBuffer.isView(t)) {
        let { buffer: r, byteOffset: n, byteLength: i } = t;
        return { $type: "Bytes", value: w.from(r, n, i).toString("base64") };
      }
      if (cp(t)) return t.values;
      if (Bt(t)) return { $type: "Decimal", value: t.toFixed() };
      if ((0, Hs.isObjectEnumValue)(t)) {
        let r = t._getName();
        if (r !== "DbNull" && r !== "JsonNull" && r !== "AnyNull") throw new Error(`Invalid ObjectEnumValue: expected DbNull, JsonNull, or AnyNull, got ${r}`);
        return { $type: "Enum", value: r };
      }
      if (pp(t)) return t.toJSON();
      if (typeof t == "object") return Ks(t, e);
      e.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: e.getSelectionPath(), argumentPath: e.getArgumentPath(), argument: { name: e.getArgumentName(), typeNames: [] }, underlyingError: `We could not serialize ${Object.prototype.toString.call(t)} value. Serialize the object to JSON or implement a ".toJSON()" method on it` });
    }
    __name(Ws, "Ws");
    function Ks(t, e) {
      if (e.shouldWrapRawValues() && t.$type) return { $type: "Raw", value: t };
      let r = {};
      for (let n in t) {
        let i = t[n], o = e.nestArgument(n);
        $e(i) || (i !== void 0 ? r[n] = Ws(i, o) : e.isPreviewFeatureOn("strictUndefinedChecks") && e.throwValidationError({ kind: "InvalidArgumentValue", argumentPath: o.getArgumentPath(), selectionPath: e.getSelectionPath(), argument: { name: e.getArgumentName(), typeNames: [] }, underlyingError: zs }));
      }
      return r;
    }
    __name(Ks, "Ks");
    function lp(t, e) {
      let r = [];
      for (let n = 0; n < t.length; n++) {
        let i = e.nestArgument(String(n)), o = t[n];
        if (o === void 0 || $e(o)) {
          let s = o === void 0 ? "undefined" : "Prisma.skip";
          e.throwValidationError({ kind: "InvalidArgumentValue", selectionPath: i.getSelectionPath(), argumentPath: i.getArgumentPath(), argument: { name: `${e.getArgumentName()}[${n}]`, typeNames: [] }, underlyingError: `Can not use \`${s}\` value within array. Use \`null\` or filter out \`${s}\` values` });
        }
        r.push(Ws(o, i));
      }
      return r;
    }
    __name(lp, "lp");
    function cp(t) {
      return typeof t == "object" && t !== null && t.__prismaRawParameters__ === true;
    }
    __name(cp, "cp");
    function pp(t) {
      return typeof t == "object" && t !== null && typeof t.toJSON == "function";
    }
    __name(pp, "pp");
    function Ei(t, e) {
      t === void 0 && e.isPreviewFeatureOn("strictUndefinedChecks") && e.throwValidationError({ kind: "InvalidSelectionValue", selectionPath: e.getSelectionPath(), underlyingError: zs });
    }
    __name(Ei, "Ei");
    var xi = class t {
      static {
        __name(this, "t");
      }
      constructor(e) {
        this.params = e;
        this.params.modelName && (this.modelOrType = this.params.runtimeDataModel.models[this.params.modelName] ?? this.params.runtimeDataModel.types[this.params.modelName]);
      }
      modelOrType;
      throwValidationError(e) {
        cn({ errors: [e], originalMethod: this.params.originalMethod, args: this.params.rootArgs ?? {}, callsite: this.params.callsite, errorFormat: this.params.errorFormat, clientVersion: this.params.clientVersion, globalOmit: this.params.globalOmit });
      }
      getSelectionPath() {
        return this.params.selectionPath;
      }
      getArgumentPath() {
        return this.params.argumentPath;
      }
      getArgumentName() {
        return this.params.argumentPath[this.params.argumentPath.length - 1];
      }
      getOutputTypeDescription() {
        if (!(!this.params.modelName || !this.modelOrType)) return { name: this.params.modelName, fields: this.modelOrType.fields.map((e) => ({ name: e.name, typeName: "boolean", isRelation: e.kind === "object" })) };
      }
      isRawAction() {
        return ["executeRaw", "queryRaw", "runCommandRaw", "findRaw", "aggregateRaw"].includes(this.params.action);
      }
      isPreviewFeatureOn(e) {
        return this.params.previewFeatures.includes(e);
      }
      shouldWrapRawValues() {
        return this.params.wrapRawValues ?? true;
      }
      getComputedFields() {
        if (this.params.modelName) return this.params.extensions.getAllComputedFields(this.params.modelName);
      }
      findField(e) {
        return this.modelOrType?.fields.find((r) => r.name === e);
      }
      nestSelection(e) {
        let r = this.findField(e), n = r?.kind === "object" ? r.type : void 0;
        return new t({ ...this.params, modelName: n, selectionPath: this.params.selectionPath.concat(e) });
      }
      getGlobalOmit() {
        return this.params.modelName && this.shouldApplyGlobalOmit() ? this.params.globalOmit?.[ct(this.params.modelName)] ?? {} : {};
      }
      shouldApplyGlobalOmit() {
        switch (this.params.action) {
          case "findFirst":
          case "findFirstOrThrow":
          case "findUniqueOrThrow":
          case "findMany":
          case "upsert":
          case "findUnique":
          case "createManyAndReturn":
          case "create":
          case "update":
          case "updateManyAndReturn":
          case "delete":
            return true;
          case "executeRaw":
          case "aggregateRaw":
          case "runCommandRaw":
          case "findRaw":
          case "createMany":
          case "deleteMany":
          case "groupBy":
          case "updateMany":
          case "count":
          case "aggregate":
          case "queryRaw":
            return false;
          default:
            st(this.params.action, "Unknown action");
        }
      }
      nestArgument(e) {
        return new t({ ...this.params, argumentPath: this.params.argumentPath.concat(e) });
      }
    };
    u();
    l();
    c();
    p();
    d();
    function Xs(t, e) {
      let r = ur(() => dp(e));
      Object.defineProperty(t, "dmmf", { get: /* @__PURE__ */ __name(() => r.get(), "get") });
    }
    __name(Xs, "Xs");
    function dp(t) {
      throw new Error("Prisma.dmmf is not available when running in edge runtimes.");
    }
    __name(dp, "dp");
    u();
    l();
    c();
    p();
    d();
    var Ti = /* @__PURE__ */ new WeakMap();
    var gn = "$$PrismaTypedSql";
    var Tr = class {
      static {
        __name(this, "Tr");
      }
      constructor(e, r) {
        Ti.set(this, { sql: e, values: r }), Object.defineProperty(this, gn, { value: gn });
      }
      get sql() {
        return Ti.get(this).sql;
      }
      get values() {
        return Ti.get(this).values;
      }
    };
    function Zs(t) {
      return (...e) => new Tr(t, e);
    }
    __name(Zs, "Zs");
    function hn(t) {
      return t != null && t[gn] === gn;
    }
    __name(hn, "hn");
    u();
    l();
    c();
    p();
    d();
    var jl = require_dist();
    u();
    l();
    c();
    p();
    d();
    Ys();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function vr(t) {
      return { getKeys() {
        return Object.keys(t);
      }, getPropertyValue(e) {
        return t[e];
      } };
    }
    __name(vr, "vr");
    u();
    l();
    c();
    p();
    d();
    function Ce(t, e) {
      return { getKeys() {
        return [t];
      }, getPropertyValue() {
        return e();
      } };
    }
    __name(Ce, "Ce");
    u();
    l();
    c();
    p();
    d();
    function xt(t) {
      let e = new Ze();
      return { getKeys() {
        return t.getKeys();
      }, getPropertyValue(r) {
        return e.getOrCreate(r, () => t.getPropertyValue(r));
      }, getPropertyDescriptor(r) {
        return t.getPropertyDescriptor?.(r);
      } };
    }
    __name(xt, "xt");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var wn = { enumerable: true, configurable: true, writable: true };
    function bn(t) {
      let e = new Set(t);
      return { getPrototypeOf: /* @__PURE__ */ __name(() => Object.prototype, "getPrototypeOf"), getOwnPropertyDescriptor: /* @__PURE__ */ __name(() => wn, "getOwnPropertyDescriptor"), has: /* @__PURE__ */ __name((r, n) => e.has(n), "has"), set: /* @__PURE__ */ __name((r, n, i) => e.add(n) && Reflect.set(r, n, i), "set"), ownKeys: /* @__PURE__ */ __name(() => [...e], "ownKeys") };
    }
    __name(bn, "bn");
    var ea = /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom");
    function Qe(t, e) {
      let r = mp(e), n = /* @__PURE__ */ new Set(), i = new Proxy(t, { get(o, s) {
        if (n.has(s)) return o[s];
        let a = r.get(s);
        return a ? a.getPropertyValue(s) : o[s];
      }, has(o, s) {
        if (n.has(s)) return true;
        let a = r.get(s);
        return a ? a.has?.(s) ?? true : Reflect.has(o, s);
      }, ownKeys(o) {
        let s = ta(Reflect.ownKeys(o), r), a = ta(Array.from(r.keys()), r);
        return [.../* @__PURE__ */ new Set([...s, ...a, ...n])];
      }, set(o, s, a) {
        return r.get(s)?.getPropertyDescriptor?.(s)?.writable === false ? false : (n.add(s), Reflect.set(o, s, a));
      }, getOwnPropertyDescriptor(o, s) {
        let a = Reflect.getOwnPropertyDescriptor(o, s);
        if (a && !a.configurable) return a;
        let m = r.get(s);
        return m ? m.getPropertyDescriptor ? { ...wn, ...m?.getPropertyDescriptor(s) } : wn : a;
      }, defineProperty(o, s, a) {
        return n.add(s), Reflect.defineProperty(o, s, a);
      }, getPrototypeOf: /* @__PURE__ */ __name(() => Object.prototype, "getPrototypeOf") });
      return i[ea] = function() {
        let o = { ...this };
        return delete o[ea], o;
      }, i;
    }
    __name(Qe, "Qe");
    function mp(t) {
      let e = /* @__PURE__ */ new Map();
      for (let r of t) {
        let n = r.getKeys();
        for (let i of n) e.set(i, r);
      }
      return e;
    }
    __name(mp, "mp");
    function ta(t, e) {
      return t.filter((r) => e.get(r)?.has?.(r) ?? true);
    }
    __name(ta, "ta");
    u();
    l();
    c();
    p();
    d();
    function Xt(t) {
      return { getKeys() {
        return t;
      }, has() {
        return false;
      }, getPropertyValue() {
      } };
    }
    __name(Xt, "Xt");
    u();
    l();
    c();
    p();
    d();
    function ra(t) {
      if (t === void 0) return "";
      let e = Wt(t);
      return new jt(0, { colors: sn }).write(e).toString();
    }
    __name(ra, "ra");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var vi = class {
      static {
        __name(this, "vi");
      }
      getLocation() {
        return null;
      }
    };
    function dt(t) {
      return typeof $EnabledCallSite == "function" && t !== "minimal" ? new $EnabledCallSite() : new vi();
    }
    __name(dt, "dt");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var na = { _avg: true, _count: true, _sum: true, _min: true, _max: true };
    function Zt(t = {}) {
      let e = gp(t);
      return Object.entries(e).reduce((n, [i, o]) => (na[i] !== void 0 ? n.select[i] = { select: o } : n[i] = o, n), { select: {} });
    }
    __name(Zt, "Zt");
    function gp(t = {}) {
      return typeof t._count == "boolean" ? { ...t, _count: { _all: t._count } } : t;
    }
    __name(gp, "gp");
    function xn(t = {}) {
      return (e) => (typeof t._count == "boolean" && (e._count = e._count._all), e);
    }
    __name(xn, "xn");
    function ia(t, e) {
      let r = xn(t);
      return e({ action: "aggregate", unpacker: r, argsMapper: Zt })(t);
    }
    __name(ia, "ia");
    u();
    l();
    c();
    p();
    d();
    function hp(t = {}) {
      let { select: e, ...r } = t;
      return typeof e == "object" ? Zt({ ...r, _count: e }) : Zt({ ...r, _count: { _all: true } });
    }
    __name(hp, "hp");
    function yp(t = {}) {
      return typeof t.select == "object" ? (e) => xn(t)(e)._count : (e) => xn(t)(e)._count._all;
    }
    __name(yp, "yp");
    function oa(t, e) {
      return e({ action: "count", unpacker: yp(t), argsMapper: hp })(t);
    }
    __name(oa, "oa");
    u();
    l();
    c();
    p();
    d();
    function wp(t = {}) {
      let e = Zt(t);
      if (Array.isArray(e.by)) for (let r of e.by) typeof r == "string" && (e.select[r] = true);
      else typeof e.by == "string" && (e.select[e.by] = true);
      return e;
    }
    __name(wp, "wp");
    function bp(t = {}) {
      return (e) => (typeof t?._count == "boolean" && e.forEach((r) => {
        r._count = r._count._all;
      }), e);
    }
    __name(bp, "bp");
    function sa(t, e) {
      return e({ action: "groupBy", unpacker: bp(t), argsMapper: wp })(t);
    }
    __name(sa, "sa");
    function aa(t, e, r) {
      if (e === "aggregate") return (n) => ia(n, r);
      if (e === "count") return (n) => oa(n, r);
      if (e === "groupBy") return (n) => sa(n, r);
    }
    __name(aa, "aa");
    u();
    l();
    c();
    p();
    d();
    function ua(t, e) {
      let r = e.fields.filter((i) => !i.relationName), n = Jo(r, "name");
      return new Proxy({}, { get(i, o) {
        if (o in i || typeof o == "symbol") return i[o];
        let s = n[o];
        if (s) return new xr(t, o, s.type, s.isList, s.kind === "enum");
      }, ...bn(Object.keys(n)) });
    }
    __name(ua, "ua");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var la = /* @__PURE__ */ __name((t) => Array.isArray(t) ? t : t.split("."), "la");
    var Si = /* @__PURE__ */ __name((t, e) => la(e).reduce((r, n) => r && r[n], t), "Si");
    var ca = /* @__PURE__ */ __name((t, e, r) => la(e).reduceRight((n, i, o, s) => Object.assign({}, Si(t, s.slice(0, o)), { [i]: n }), r), "ca");
    function xp(t, e) {
      return t === void 0 || e === void 0 ? [] : [...e, "select", t];
    }
    __name(xp, "xp");
    function Ep(t, e, r) {
      return e === void 0 ? t ?? {} : ca(e, r, t || true);
    }
    __name(Ep, "Ep");
    function Ai(t, e, r, n, i, o) {
      let s = t._runtimeDataModel.models[e], a;
      return (m) => {
        let h = dt(t._errorFormat), E = xp(n, i), N = Ep(m, o, E), $ = r({ dataPath: E, callsite: h })(N), U = Pp(t, e);
        return new Proxy($, { get(B, q) {
          if (!U.includes(q)) return B[q];
          a ??= Object.fromEntries(s.fields.map((z) => [z.name, z]));
          let Z = [a[q].type, r, q], L = [E, N];
          return Ai(t, ...Z, ...L);
        }, ...bn([...U, ...Object.getOwnPropertyNames($)]) });
      };
    }
    __name(Ai, "Ai");
    function Pp(t, e) {
      return t._runtimeDataModel.models[e].fields.filter((r) => r.kind === "object").map((r) => r.name);
    }
    __name(Pp, "Pp");
    var Tp = ["findUnique", "findUniqueOrThrow", "findFirst", "findFirstOrThrow", "create", "update", "upsert", "delete"];
    var vp = ["aggregate", "count", "groupBy"];
    function Ri(t, e) {
      let r = t._extensions.getAllModelExtensions(e) ?? {}, n = [Sp(t, e), Rp(t, e), vr(r), Ce("name", () => e), Ce("$name", () => e), Ce("$parent", () => t._appliedParent)];
      return Qe({}, n);
    }
    __name(Ri, "Ri");
    function Sp(t, e) {
      let r = et(e), n = Object.keys(hr).concat("count");
      return { getKeys() {
        return n;
      }, getPropertyValue(i) {
        let o = i, s = /* @__PURE__ */ __name((a) => (m) => {
          let h = dt(t._errorFormat);
          return t._createPrismaPromise((E) => {
            let N = { args: m, dataPath: [], action: o, model: e, clientMethod: `${r}.${i}`, jsModelName: r, transaction: E, callsite: h };
            return t._request({ ...N, ...a });
          }, { action: o, args: m, model: e });
        }, "s");
        return Tp.includes(o) ? Ai(t, e, s) : Ap(i) ? aa(t, i, s) : s({});
      } };
    }
    __name(Sp, "Sp");
    function Ap(t) {
      return vp.includes(t);
    }
    __name(Ap, "Ap");
    function Rp(t, e) {
      return xt(Ce("fields", () => {
        let r = t._runtimeDataModel.models[e];
        return ua(e, r);
      }));
    }
    __name(Rp, "Rp");
    u();
    l();
    c();
    p();
    d();
    function pa(t) {
      return t.replace(/^./, (e) => e.toUpperCase());
    }
    __name(pa, "pa");
    var Ci = /* @__PURE__ */ Symbol();
    function Sr(t) {
      let e = [Cp(t), Ip(t), Ce(Ci, () => t), Ce("$parent", () => t._appliedParent)], r = t._extensions.getAllClientExtensions();
      return r && e.push(vr(r)), Qe(t, e);
    }
    __name(Sr, "Sr");
    function Cp(t) {
      let e = Object.getPrototypeOf(t._originalClient), r = [...new Set(Object.getOwnPropertyNames(e))];
      return { getKeys() {
        return r;
      }, getPropertyValue(n) {
        return t[n];
      } };
    }
    __name(Cp, "Cp");
    function Ip(t) {
      let e = Object.keys(t._runtimeDataModel.models), r = e.map(et), n = [...new Set(e.concat(r))];
      return xt({ getKeys() {
        return n;
      }, getPropertyValue(i) {
        let o = pa(i);
        if (t._runtimeDataModel.models[o] !== void 0) return Ri(t, o);
        if (t._runtimeDataModel.models[i] !== void 0) return Ri(t, i);
      }, getPropertyDescriptor(i) {
        if (!r.includes(i)) return { enumerable: false };
      } });
    }
    __name(Ip, "Ip");
    function da(t) {
      return t[Ci] ? t[Ci] : t;
    }
    __name(da, "da");
    function ma(t) {
      if (typeof t == "function") return t(this);
      let e = Object.create(this._originalClient, { _extensions: { value: this._extensions.append(t) }, _appliedParent: { value: this, configurable: true }, $on: { value: void 0 } });
      return Sr(e);
    }
    __name(ma, "ma");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function fa({ result: t, modelName: e, select: r, omit: n, extensions: i }) {
      let o = i.getAllComputedFields(e);
      if (!o) return t;
      let s = [], a = [];
      for (let m of Object.values(o)) {
        if (n) {
          if (n[m.name]) continue;
          let h = m.needs.filter((E) => n[E]);
          h.length > 0 && a.push(Xt(h));
        } else if (r) {
          if (!r[m.name]) continue;
          let h = m.needs.filter((E) => !r[E]);
          h.length > 0 && a.push(Xt(h));
        }
        kp(t, m.needs) && s.push(Op(m, Qe(t, s), e));
      }
      return s.length > 0 || a.length > 0 ? Qe(t, [...s, ...a]) : t;
    }
    __name(fa, "fa");
    function kp(t, e) {
      return e.every((r) => fi(t, r));
    }
    __name(kp, "kp");
    function Op(t, e, r) {
      return xt(Ce(t.name, () => t.compute(e, r)));
    }
    __name(Op, "Op");
    u();
    l();
    c();
    p();
    d();
    function En({ visitor: t, result: e, args: r, runtimeDataModel: n, modelName: i }) {
      if (Array.isArray(e)) {
        for (let s = 0; s < e.length; s++) e[s] = En({ result: e[s], args: r, modelName: i, runtimeDataModel: n, visitor: t });
        return e;
      }
      let o = t(e, i, r) ?? e;
      return r.include && ga({ includeOrSelect: r.include, result: o, parentModelName: i, runtimeDataModel: n, visitor: t }), r.select && ga({ includeOrSelect: r.select, result: o, parentModelName: i, runtimeDataModel: n, visitor: t }), o;
    }
    __name(En, "En");
    function ga({ includeOrSelect: t, result: e, parentModelName: r, runtimeDataModel: n, visitor: i }) {
      for (let [o, s] of Object.entries(t)) {
        if (!s || e[o] == null || $e(s)) continue;
        let m = n.models[r].fields.find((E) => E.name === o);
        if (!m || m.kind !== "object" || !m.relationName) continue;
        let h = typeof s == "object" ? s : {};
        e[o] = En({ visitor: i, result: e[o], args: h, modelName: m.type, runtimeDataModel: n });
      }
    }
    __name(ga, "ga");
    function ha({ result: t, modelName: e, args: r, extensions: n, runtimeDataModel: i, globalOmit: o }) {
      return n.isEmpty() || t == null || typeof t != "object" || !i.models[e] ? t : En({ result: t, args: r ?? {}, modelName: e, runtimeDataModel: i, visitor: /* @__PURE__ */ __name((a, m, h) => {
        let E = et(m);
        return fa({ result: a, modelName: E, select: h.select, omit: h.select ? void 0 : { ...o?.[E], ...h.omit }, extensions: n });
      }, "visitor") });
    }
    __name(ha, "ha");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Et = require_dist();
    u();
    l();
    c();
    p();
    d();
    var Np = ["$connect", "$disconnect", "$on", "$use", "$extends"];
    var ya = Np;
    function wa(t) {
      if (t instanceof Et.Sql) return Dp(t);
      if (hn(t)) return Mp(t);
      if (Array.isArray(t)) {
        let r = [t[0]];
        for (let n = 1; n < t.length; n++) r[n] = Ar(t[n]);
        return r;
      }
      let e = {};
      for (let r in t) e[r] = Ar(t[r]);
      return e;
    }
    __name(wa, "wa");
    function Dp(t) {
      return new Et.Sql(t.strings, t.values);
    }
    __name(Dp, "Dp");
    function Mp(t) {
      return new Tr(t.sql, t.values);
    }
    __name(Mp, "Mp");
    function Ar(t) {
      if (typeof t != "object" || t == null || (0, Et.isObjectEnumValue)(t) || zt(t) || $e(t)) return t;
      if (Bt(t)) return new Et.Decimal(t.toFixed());
      if (Vt(t)) return /* @__PURE__ */ new Date(+t);
      if (ArrayBuffer.isView(t)) return t.slice(0);
      if (Array.isArray(t)) {
        let e = t.length, r;
        for (r = Array(e); e--; ) r[e] = Ar(t[e]);
        return r;
      }
      if (typeof t == "object") {
        let e = {};
        for (let r in t) r === "__proto__" ? Object.defineProperty(e, r, { value: Ar(t[r]), configurable: true, enumerable: true, writable: true }) : e[r] = Ar(t[r]);
        return e;
      }
      st(t, "Unknown value");
    }
    __name(Ar, "Ar");
    function xa(t, e, r, n = 0) {
      return t._createPrismaPromise((i) => {
        let o = e.customDataProxyFetch;
        return "transaction" in e && i !== void 0 && (e.transaction?.kind === "batch" && e.transaction.lock.then(), e.transaction = i), n === r.length ? t._executeRequest(e) : r[n]({ model: e.model, operation: e.model ? e.action : e.clientMethod, args: wa(e.args ?? {}), __internalParams: e, query: /* @__PURE__ */ __name((s, a = e) => {
          let m = a.customDataProxyFetch;
          return a.customDataProxyFetch = va(o, m), a.args = s, xa(t, a, r, n + 1);
        }, "query") });
      });
    }
    __name(xa, "xa");
    function Ea(t, e) {
      let { jsModelName: r, action: n, clientMethod: i } = e, o = r ? n : i;
      if (t._extensions.isEmpty()) return t._executeRequest(e);
      let s = t._extensions.getAllQueryCallbacks(r ?? "$none", o);
      return xa(t, e, s);
    }
    __name(Ea, "Ea");
    function Pa(t) {
      return (e) => {
        let r = { requests: e }, n = e[0].extensions.getAllBatchQueryCallbacks();
        return n.length ? Ta(r, n, 0, t) : t(r);
      };
    }
    __name(Pa, "Pa");
    function Ta(t, e, r, n) {
      if (r === e.length) return n(t);
      let i = t.customDataProxyFetch, o = t.requests[0].transaction;
      return e[r]({ args: { queries: t.requests.map((s) => ({ model: s.modelName, operation: s.action, args: s.args })), transaction: o ? { isolationLevel: o.kind === "batch" ? o.isolationLevel : void 0 } : void 0 }, __internalParams: t, query(s, a = t) {
        let m = a.customDataProxyFetch;
        return a.customDataProxyFetch = va(i, m), Ta(a, e, r + 1, n);
      } });
    }
    __name(Ta, "Ta");
    var ba = /* @__PURE__ */ __name((t) => t, "ba");
    function va(t = ba, e = ba) {
      return (r) => t(e(r));
    }
    __name(va, "va");
    u();
    l();
    c();
    p();
    d();
    function Aa({ dataPath: t, modelName: e, args: r, runtimeDataModel: n }) {
      let i = { modelName: e, args: r ?? {} }, o = _p(t);
      if (!o || o.length === 0) return i;
      let s = e, a = r ?? {};
      for (let m of o) {
        let h = n.models[s];
        if (!h) return i;
        let E = h.fields.find((N) => N.name === m);
        if (!E) throw new Error(`Could not resolve relation field "${m}" on model "${s}" from dataPath "${t.join(".")}"`);
        if (E.kind !== "object" || !E.relationName) return i;
        s = E.type, a = Lp(a, m);
      }
      return { modelName: s, args: a };
    }
    __name(Aa, "Aa");
    function _p(t) {
      let e = [];
      for (let r = 0; r < t.length; r += 2) {
        let n = t[r], i = t[r + 1];
        if (n !== "select" && n !== "include" || i === void 0) return;
        e.push(i);
      }
      return e;
    }
    __name(_p, "_p");
    function Lp(t, e) {
      let r = t.select?.[e];
      if (Sa(r)) return r;
      let n = t.include?.[e];
      return Sa(n) ? n : {};
    }
    __name(Lp, "Lp");
    function Sa(t) {
      return !!t && typeof t == "object" && !Array.isArray(t);
    }
    __name(Sa, "Sa");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Na = require_dist();
    u();
    l();
    c();
    p();
    d();
    var Rr = require_dist();
    function Yt(t) {
      return ArrayBuffer.isView(t) && Object.prototype.toString.call(t) === "[object Uint8Array]";
    }
    __name(Yt, "Yt");
    function Cr(t) {
      return Object.prototype.toString.call(t) === "[object Date]";
    }
    __name(Cr, "Cr");
    function Y(t, e) {
      throw new Error(e);
    }
    __name(Y, "Y");
    function ki(t, e) {
      return t === e || t !== null && e !== null && typeof t == "object" && typeof e == "object" && Object.keys(t).length === Object.keys(e).length && Object.keys(t).every((r) => ki(t[r], e[r]));
    }
    __name(ki, "ki");
    function er(t, e) {
      let r = Object.keys(t), n = Object.keys(e);
      return (r.length < n.length ? r : n).every((o) => {
        if (typeof t[o] == typeof e[o] && typeof t[o] != "object") return t[o] === e[o];
        if (Rr.Decimal.isDecimal(t[o]) || Rr.Decimal.isDecimal(e[o])) {
          let s = Ra(t[o]), a = Ra(e[o]);
          return s && a && s.equals(a);
        } else if (Yt(t[o]) || Yt(e[o])) {
          let s = Ca(t[o]), a = Ca(e[o]);
          return s && a && s.equals(a);
        } else {
          if (Cr(t[o]) || Cr(e[o])) return Ia(t[o])?.getTime() === Ia(e[o])?.getTime();
          if (typeof t[o] == "bigint" || typeof e[o] == "bigint") return ka(t[o]) === ka(e[o]);
          if (typeof t[o] == "number" || typeof e[o] == "number") return Oa(t[o]) === Oa(e[o]);
        }
        return ki(t[o], e[o]);
      });
    }
    __name(er, "er");
    function Ra(t) {
      return Rr.Decimal.isDecimal(t) ? t : typeof t == "number" || typeof t == "string" ? new Rr.Decimal(t) : void 0;
    }
    __name(Ra, "Ra");
    function Ca(t) {
      return w.isBuffer(t) ? t : Yt(t) ? w.from(t.buffer, t.byteOffset, t.byteLength) : typeof t == "string" ? w.from(t, "base64") : void 0;
    }
    __name(Ca, "Ca");
    function Ia(t) {
      return Cr(t) ? t : typeof t == "string" || typeof t == "number" ? new Date(t) : void 0;
    }
    __name(Ia, "Ia");
    function ka(t) {
      return typeof t == "bigint" ? t : typeof t == "number" || typeof t == "string" ? BigInt(t) : void 0;
    }
    __name(ka, "ka");
    function Oa(t) {
      return typeof t == "number" ? t : typeof t == "string" ? Number(t) : void 0;
    }
    __name(Oa, "Oa");
    function Je(t) {
      return JSON.stringify(t, (e, r) => typeof r == "bigint" ? r.toString() : ArrayBuffer.isView(r) ? w.from(r.buffer, r.byteOffset, r.byteLength).toString("base64") : r);
    }
    __name(Je, "Je");
    var Ii = 8192;
    function Pn(t, e) {
      if (e.length <= Ii) {
        t.push(...e);
        return;
      }
      for (let r = 0; r < e.length; r += Ii) t.push(...e.slice(r, r + Ii));
    }
    __name(Pn, "Pn");
    function Fp(t) {
      return t !== null && typeof t == "object" && typeof t.$type == "string";
    }
    __name(Fp, "Fp");
    function $p(t, e) {
      let r = {};
      for (let n of Object.keys(t)) r[n] = e(t[n], n);
      return r;
    }
    __name($p, "$p");
    function Ge(t) {
      return t === null ? t : Array.isArray(t) ? t.map(Ge) : typeof t == "object" ? Fp(t) ? Up(t) : t.constructor !== null && t.constructor.name !== "Object" ? t : $p(t, Ge) : t;
    }
    __name(Ge, "Ge");
    function Up({ $type: t, value: e }) {
      switch (t) {
        case "BigInt":
          return BigInt(e);
        case "Bytes":
          return new Uint8Array(w.from(e, "base64"));
        case "DateTime":
          return new Date(e);
        case "Decimal":
          return new Na.Decimal(e);
        case "Json":
          return JSON.parse(e);
        case "Raw":
          return e;
        case "FieldRef":
          throw new Error("FieldRef tagged values cannot be deserialized to JavaScript values");
        case "Enum":
          return e;
        default:
          Y(e, "Unknown tagged value");
      }
    }
    __name(Up, "Up");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Tn(t) {
      return t.name === "DriverAdapterError" && typeof t.cause == "object";
    }
    __name(Tn, "Tn");
    u();
    l();
    c();
    p();
    d();
    var G = { Int32: 0, Int64: 1, Float: 2, Double: 3, Numeric: 4, Boolean: 5, Character: 6, Text: 7, Date: 8, Time: 9, DateTime: 10, Json: 11, Enum: 12, Bytes: 13, Set: 14, Uuid: 15, Int32Array: 64, Int64Array: 65, FloatArray: 66, DoubleArray: 67, NumericArray: 68, BooleanArray: 69, CharacterArray: 70, TextArray: 71, DateArray: 72, TimeArray: 73, DateTimeArray: 74, JsonArray: 75, EnumArray: 76, BytesArray: 77, UuidArray: 78, UnknownNumber: 128 };
    var be = class extends Error {
      static {
        __name(this, "be");
      }
      name = "UserFacingError";
      code;
      meta;
      constructor(e, r, n) {
        super(e), this.code = r, this.meta = n ?? {};
      }
      toQueryResponseErrorObject() {
        return { error: this.message, user_facing_error: { is_panic: false, message: this.message, meta: this.meta, error_code: this.code } };
      }
    };
    function mt(t) {
      if (!Tn(t)) throw t;
      let e = jp(t), r = Ma(t);
      if (e !== void 0 && r !== void 0) {
        let n = { driverAdapterError: t };
        throw t.cause.kind === "UniqueConstraintViolation" && t.cause.table && (n.table = t.cause.table), new be(r, e, n);
      }
      throw Bp(t.cause.kind) ? qp(t) : t;
    }
    __name(mt, "mt");
    function Ni(t) {
      throw Tn(t) ? Vp(t) : t;
    }
    __name(Ni, "Ni");
    function Vp(t) {
      let e = t.cause.originalCode ?? "N/A", r = Da(t);
      return new be(`Raw query failed. Code: \`${e}\`. Message: \`${r}\``, "P2010", { driverAdapterError: t });
    }
    __name(Vp, "Vp");
    function qp(t) {
      let e = t.cause.originalCode ?? "N/A", r = Da(t);
      return new be(`Database error. Code: \`${e}\`. Message: \`${r}\``, "P2039", { driverAdapterError: t });
    }
    __name(qp, "qp");
    function Da(t) {
      return t.cause.originalMessage ?? Ma(t) ?? t.message ?? "N/A";
    }
    __name(Da, "Da");
    function Bp(t) {
      switch (t) {
        case "postgres":
        case "mysql":
        case "sqlite":
        case "mssql":
          return true;
        default:
          return false;
      }
    }
    __name(Bp, "Bp");
    function jp(t) {
      switch (t.cause.kind) {
        case "AuthenticationFailed":
          return "P1000";
        case "DatabaseNotReachable":
          return "P1001";
        case "DatabaseDoesNotExist":
          return "P1003";
        case "SocketTimeout":
          return "P1008";
        case "DatabaseAlreadyExists":
          return "P1009";
        case "DatabaseAccessDenied":
          return "P1010";
        case "TlsConnectionError":
          return "P1011";
        case "ConnectionClosed":
          return "P1017";
        case "TransactionAlreadyClosed":
          return "P1018";
        case "LengthMismatch":
          return "P2000";
        case "UniqueConstraintViolation":
          return "P2002";
        case "ForeignKeyConstraintViolation":
        case "RestrictViolation":
          return "P2003";
        case "InvalidInputValue":
          return "P2007";
        case "UnsupportedNativeDataType":
          return "P2010";
        case "NullConstraintViolation":
          return "P2011";
        case "ValueOutOfRange":
          return "P2020";
        case "TableDoesNotExist":
          return "P2021";
        case "ColumnNotFound":
          return "P2022";
        case "InvalidIsolationLevel":
        case "InconsistentColumnData":
          return "P2023";
        case "MissingFullTextSearchIndex":
          return "P2030";
        case "TransactionWriteConflict":
          return "P2034";
        case "GenericJs":
          return "P2036";
        case "TooManyConnections":
          return "P2037";
        case "postgres":
        case "sqlite":
        case "mysql":
        case "mssql":
          return;
        default:
          Y(t.cause, `Unknown error: ${Je(t.cause)}`);
      }
    }
    __name(jp, "jp");
    function Ma(t) {
      switch (t.cause.kind) {
        case "AuthenticationFailed":
          return `Authentication failed against the database server, the provided database credentials for \`${t.cause.user ?? "(not available)"}\` are not valid`;
        case "DatabaseNotReachable": {
          let e = t.cause.host && t.cause.port ? `${t.cause.host}:${t.cause.port}` : t.cause.host;
          return `Can't reach database server${e ? ` at ${e}` : ""}`;
        }
        case "DatabaseDoesNotExist":
          return `Database \`${t.cause.db ?? "(not available)"}\` does not exist on the database server`;
        case "SocketTimeout":
          return "Operation has timed out";
        case "DatabaseAlreadyExists":
          return `Database \`${t.cause.db ?? "(not available)"}\` already exists on the database server`;
        case "DatabaseAccessDenied":
          return `User was denied access on the database \`${t.cause.db ?? "(not available)"}\``;
        case "TlsConnectionError":
          return `Error opening a TLS connection: ${t.cause.reason}`;
        case "ConnectionClosed":
          return "Server has closed the connection.";
        case "TransactionAlreadyClosed":
          return t.cause.cause;
        case "LengthMismatch":
          return `The provided value for the column is too long for the column's type. Column: ${t.cause.column ?? "(not available)"}`;
        case "UniqueConstraintViolation":
          return `Unique constraint failed on the ${Oi(t.cause.constraint)}`;
        case "ForeignKeyConstraintViolation":
        case "RestrictViolation":
          return `Foreign key constraint violated on the ${Oi(t.cause.constraint)}`;
        case "UnsupportedNativeDataType":
          return `Failed to deserialize column of type '${t.cause.type}'. If you're using $queryRaw and this column is explicitly marked as \`Unsupported\` in your Prisma schema, try casting this column to any supported Prisma type such as \`String\`.`;
        case "NullConstraintViolation":
          return `Null constraint violation on the ${Oi(t.cause.constraint)}`;
        case "ValueOutOfRange":
          return `Value out of range for the type: ${t.cause.cause}`;
        case "TableDoesNotExist":
          return `The table \`${t.cause.table ?? "(not available)"}\` does not exist in the current database.`;
        case "ColumnNotFound":
          return `The column \`${t.cause.column ?? "(not available)"}\` does not exist in the current database.`;
        case "InvalidIsolationLevel":
          return `Error in connector: Conversion error: ${t.cause.level}`;
        case "InconsistentColumnData":
          return `Inconsistent column data: ${t.cause.cause}`;
        case "MissingFullTextSearchIndex":
          return "Cannot find a fulltext index to use for the native search, try adding a @@fulltext([Fields...]) to your schema";
        case "TransactionWriteConflict":
          return "Transaction failed due to a write conflict or a deadlock. Please retry your transaction";
        case "GenericJs":
          return `Error in external connector (id ${t.cause.id})`;
        case "TooManyConnections":
          return `Too many database connections opened: ${t.cause.cause}`;
        case "InvalidInputValue":
          return `Invalid input value: ${t.cause.message}`;
        case "sqlite":
        case "postgres":
        case "mysql":
        case "mssql":
          return;
        default:
          Y(t.cause, `Unknown error: ${Je(t.cause)}`);
      }
    }
    __name(Ma, "Ma");
    function Oi(t) {
      return t && "fields" in t ? `fields: (${t.fields.map((e) => `\`${e}\``).join(", ")})` : t && "index" in t ? `constraint: \`${t.index}\`` : t && "foreignKey" in t ? "foreign key" : "(not available)";
    }
    __name(Oi, "Oi");
    function Qp(t) {
      if (typeof t != "object" || t === null) return false;
      let e = t;
      return "$type" in e && e.$type === "Param" || "prisma__type" in e && e.prisma__type === "param";
    }
    __name(Qp, "Qp");
    function Jp(t) {
      return "prisma__type" in t ? t.prisma__value?.name : t.value.name;
    }
    __name(Jp, "Jp");
    function Gp(t, e) {
      let r = {};
      for (let [n, i] of Object.entries(t)) if (r[n] = i, Qp(i)) {
        let o = Jp(i);
        o && o in e && (r[n] = e[o]);
      }
      return r;
    }
    __name(Gp, "Gp");
    function _a(t, e, r = {}) {
      let n = t.map((o) => e.keys.reduce((s, a) => (s[a] = Ge(o[a]), s), {})), i = new Set(e.nestedSelection);
      return e.arguments.map((o) => {
        let s = Gp(o, r), a = n.findIndex((m) => er(m, s));
        if (a === -1) return e.expectNonEmpty ? new be("An operation failed because it depends on one or more records that were required but not found", "P2025") : null;
        {
          let m = Object.entries(t[a]).filter(([h]) => i.has(h));
          return Object.fromEntries(m);
        }
      });
    }
    __name(_a, "_a");
    u();
    l();
    c();
    p();
    d();
    var $a = require_dist();
    var oe = class extends be {
      static {
        __name(this, "oe");
      }
      name = "DataMapperError";
      constructor(e, r) {
        super(e, "P2023", r);
      }
    };
    var La = /* @__PURE__ */ new WeakMap();
    function Hp(t) {
      let e = La.get(t);
      return e || (e = Object.entries(t), La.set(t, e)), e;
    }
    __name(Hp, "Hp");
    function Mi(t, e, r) {
      switch (e.type) {
        case "affectedRows":
          if (typeof t != "number") throw new oe(`Expected an affected rows count, got: ${typeof t} (${t})`);
          return { count: t };
        case "object":
          return _i(t, e.fields, r, e.skipNulls);
        case "field":
          return Di(t, "<result>", e.fieldType, r);
        default:
          Y(e, `Invalid data mapping type: '${e.type}'`);
      }
    }
    __name(Mi, "Mi");
    function _i(t, e, r, n) {
      if (t === null) return null;
      if (Array.isArray(t)) {
        let i = t;
        return n && (i = i.filter((o) => o !== null)), i.map((o) => Fa(o, e, r));
      }
      if (typeof t == "object") return Fa(t, e, r);
      if (typeof t == "string") {
        let i;
        try {
          i = JSON.parse(t);
        } catch (o) {
          throw new oe("Expected an array or object, got a string that is not valid JSON", { cause: o });
        }
        return _i(i, e, r, n);
      }
      throw new oe(`Expected an array or an object, got: ${typeof t}`);
    }
    __name(_i, "_i");
    function Fa(t, e, r) {
      if (typeof t != "object") throw new oe(`Expected an object, but got '${typeof t}'`);
      let n = {};
      for (let [i, o] of Hp(e)) switch (o.type) {
        case "affectedRows":
          throw new oe(`Unexpected 'AffectedRows' node in data mapping for field '${i}'`);
        case "object": {
          let { serializedName: s, fields: a, skipNulls: m } = o;
          if (s !== null && !Object.hasOwn(t, s)) throw new oe(`Missing data field (Object): '${i}'; node: ${JSON.stringify(o)}; data: ${JSON.stringify(t)}`);
          let h = s !== null ? t[s] : t;
          n[i] = _i(h, a, r, m);
          break;
        }
        case "field":
          {
            let s = o.dbName;
            if (Object.hasOwn(t, s)) n[i] = zp(t[s], s, o.fieldType, r);
            else throw new oe(`Missing data field (Value): '${s}'; node: ${JSON.stringify(o)}; data: ${JSON.stringify(t)}`);
          }
          break;
        default:
          Y(o, `DataMapper: Invalid data mapping node type: '${o.type}'`);
      }
      return n;
    }
    __name(Fa, "Fa");
    function zp(t, e, r, n) {
      return t === null ? r.arity === "list" ? [] : null : r.arity === "list" ? t.map((o, s) => Di(o, `${e}[${s}]`, r, n)) : Di(t, e, r, n);
    }
    __name(zp, "zp");
    function Di(t, e, r, n) {
      switch (r.type) {
        case "unsupported":
          return t;
        case "string": {
          if (typeof t != "string") throw new oe(`Expected a string in column '${e}', got ${typeof t}: ${t}`);
          return t;
        }
        case "int":
          switch (typeof t) {
            case "number":
              return Math.trunc(t);
            case "string": {
              let i = Math.trunc(Number(t));
              if (Number.isNaN(i) || !Number.isFinite(i)) throw new oe(`Expected an integer in column '${e}', got string: ${t}`);
              if (!Number.isSafeInteger(i)) throw new oe(`Integer value in column '${e}' is too large to represent as a JavaScript number without loss of precision, got: ${t}. Consider using BigInt type.`);
              return i;
            }
            default:
              throw new oe(`Expected an integer in column '${e}', got ${typeof t}: ${t}`);
          }
        case "bigint": {
          if (typeof t != "number" && typeof t != "string") throw new oe(`Expected a bigint in column '${e}', got ${typeof t}: ${t}`);
          return { $type: "BigInt", value: t };
        }
        case "float": {
          if (typeof t == "number") return t;
          if (typeof t == "string") {
            let i = Number(t);
            if (Number.isNaN(i) && !/^[-+]?nan$/.test(t.toLowerCase())) throw new oe(`Expected a float in column '${e}', got string: ${t}`);
            return i;
          }
          throw new oe(`Expected a float in column '${e}', got ${typeof t}: ${t}`);
        }
        case "boolean": {
          if (typeof t == "boolean") return t;
          if (typeof t == "number") return t === 1;
          if (typeof t == "string") {
            if (t === "true" || t === "TRUE" || t === "1") return true;
            if (t === "false" || t === "FALSE" || t === "0") return false;
            throw new oe(`Expected a boolean in column '${e}', got ${typeof t}: ${t}`);
          }
          if (Array.isArray(t) || Yt(t)) {
            for (let i of t) if (i !== 0) return true;
            return false;
          }
          throw new oe(`Expected a boolean in column '${e}', got ${typeof t}: ${t}`);
        }
        case "decimal":
          if (typeof t != "number" && typeof t != "string" && !$a.Decimal.isDecimal(t)) throw new oe(`Expected a decimal in column '${e}', got ${typeof t}: ${t}`);
          return { $type: "Decimal", value: t };
        case "datetime": {
          if (typeof t == "string") return { $type: "DateTime", value: Kp(t) };
          if (typeof t == "number" || Cr(t)) return { $type: "DateTime", value: t };
          throw new oe(`Expected a date in column '${e}', got ${typeof t}: ${t}`);
        }
        case "object":
          return { $type: "Json", value: Je(t) };
        case "json":
          return { $type: "Json", value: `${t}` };
        case "bytes": {
          switch (r.encoding) {
            case "base64":
              if (typeof t != "string") throw new oe(`Expected a base64-encoded byte array in column '${e}', got ${typeof t}: ${t}`);
              return { $type: "Bytes", value: t };
            case "hex":
              if (typeof t != "string" || !t.startsWith("\\x")) throw new oe(`Expected a hex-encoded byte array in column '${e}', got ${typeof t}: ${t}`);
              return { $type: "Bytes", value: w.from(t.slice(2), "hex").toString("base64") };
            case "array":
              if (Array.isArray(t)) return { $type: "Bytes", value: w.from(t).toString("base64") };
              if (Yt(t)) return { $type: "Bytes", value: w.from(t).toString("base64") };
              throw new oe(`Expected a byte array in column '${e}', got ${typeof t}: ${t}`);
            default:
              Y(r.encoding, `DataMapper: Unknown bytes encoding: ${r.encoding}`);
          }
          break;
        }
        case "enum": {
          let i = n[r.name];
          if (i === void 0) throw new oe(`Unknown enum '${r.name}'`);
          let o = i[`${t}`];
          if (o === void 0) throw new oe(`Value '${t}' not found in enum '${r.name}'`);
          return o;
        }
        default:
          Y(r, `DataMapper: Unknown result type: ${r.type}`);
      }
    }
    __name(Di, "Di");
    var Wp = /\d{2}:\d{2}:\d{2}(?:\.\d+)?(Z|[+-]\d{2}(:?\d{2})?)?$/;
    function Kp(t) {
      let e = Wp.exec(t);
      if (e === null) return `${t}T00:00:00Z`;
      let r = t, [n, i, o] = e;
      if (i !== void 0 && i !== "Z" && o === void 0 ? r = `${t}:00` : i === void 0 && (r = `${t}Z`), n.length === t.length) return `1970-01-01T${r}`;
      let s = e.index - 1;
      return r[s] === " " && (r = `${r.slice(0, s)}T${r.slice(s + 1)}`), r;
    }
    __name(Kp, "Kp");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Ue(t) {
      if (typeof t != "object") return t;
      var e, r, n = Object.prototype.toString.call(t);
      if (n === "[object Object]") {
        if (t.constructor !== Object && typeof t.constructor == "function") {
          r = new t.constructor();
          for (e in t) t.hasOwnProperty(e) && r[e] !== t[e] && (r[e] = Ue(t[e]));
        } else {
          r = {};
          for (e in t) e === "__proto__" ? Object.defineProperty(r, e, { value: Ue(t[e]), configurable: true, enumerable: true, writable: true }) : r[e] = Ue(t[e]);
        }
        return r;
      }
      if (n === "[object Array]") {
        for (e = t.length, r = Array(e); e--; ) r[e] = Ue(t[e]);
        return r;
      }
      return n === "[object Set]" ? (r = /* @__PURE__ */ new Set(), t.forEach(function(i) {
        r.add(Ue(i));
      }), r) : n === "[object Map]" ? (r = /* @__PURE__ */ new Map(), t.forEach(function(i, o) {
        r.set(Ue(o), Ue(i));
      }), r) : n === "[object Date]" ? /* @__PURE__ */ new Date(+t) : n === "[object RegExp]" ? (r = new RegExp(t.source, t.flags), r.lastIndex = t.lastIndex, r) : n === "[object DataView]" ? new t.constructor(Ue(t.buffer)) : n === "[object ArrayBuffer]" ? t.slice(0) : n.slice(-6) === "Array]" ? new t.constructor(t) : t;
    }
    __name(Ue, "Ue");
    u();
    l();
    c();
    p();
    d();
    function Xp(t) {
      let e = Object.entries(t);
      return e.length === 0 ? "" : (e.sort(([n], [i]) => n.localeCompare(i)), `/*${e.map(([n, i]) => {
        let o = encodeURIComponent(n), s = encodeURIComponent(i).replace(/'/g, "\\'");
        return `${o}='${s}'`;
      }).join(",")}*/`);
    }
    __name(Xp, "Xp");
    function vn(t, e) {
      let r = {};
      for (let n of t) {
        let i = n(Ue(e));
        for (let [o, s] of Object.entries(i)) s !== void 0 && (r[o] = s);
      }
      return r;
    }
    __name(vn, "vn");
    function Ua(t, e) {
      let r = vn(t, e);
      return Xp(r);
    }
    __name(Ua, "Ua");
    function Va(t, e) {
      return e ? `${t} ${e}` : t;
    }
    __name(Va, "Va");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Ir;
    (function(t) {
      t[t.INTERNAL = 0] = "INTERNAL", t[t.SERVER = 1] = "SERVER", t[t.CLIENT = 2] = "CLIENT", t[t.PRODUCER = 3] = "PRODUCER", t[t.CONSUMER = 4] = "CONSUMER";
    })(Ir || (Ir = {}));
    function Zp(t) {
      switch (t) {
        case "postgresql":
        case "postgres":
        case "prisma+postgres":
          return "postgresql";
        case "sqlserver":
          return "mssql";
        case "mysql":
        case "sqlite":
        case "cockroachdb":
        case "mongodb":
          return t;
        default:
          Y(t, `Unknown provider: ${t}`);
      }
    }
    __name(Zp, "Zp");
    async function Sn({ query: t, tracingHelper: e, provider: r, onQuery: n, execute: i }) {
      let o = n === void 0 ? i : async () => {
        let s = /* @__PURE__ */ new Date(), a = T.now(), m = await i(), h = T.now();
        return n({ timestamp: s, duration: h - a, query: t.sql, params: t.args }), m;
      };
      return e.isEnabled() ? await e.runInChildSpan({ name: "db_query", kind: Ir.CLIENT, attributes: { "db.query.text": t.sql, "db.system.name": Zp(r) } }, o) : o();
    }
    __name(Sn, "Sn");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Pt(t, e) {
      var r = "000000000" + t;
      return r.substr(r.length - e);
    }
    __name(Pt, "Pt");
    var qa = Mt(cs(), 1);
    function Yp() {
      try {
        return qa.default.hostname();
      } catch {
        return b.env._CLUSTER_NETWORK_NAME_ || b.env.COMPUTERNAME || "hostname";
      }
    }
    __name(Yp, "Yp");
    var Ba = 2;
    var ed = Pt(b.pid.toString(36), Ba);
    var ja = Yp();
    var td = ja.length;
    var rd = Pt(ja.split("").reduce(function(t, e) {
      return +t + e.charCodeAt(0);
    }, +td + 36).toString(36), Ba);
    function Li() {
      return ed + rd;
    }
    __name(Li, "Li");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function An(t) {
      return typeof t == "string" && /^c[a-z0-9]{20,32}$/.test(t);
    }
    __name(An, "An");
    function Fi(t) {
      let n = Math.pow(36, 4), i = 0;
      function o() {
        return Pt((Math.random() * n << 0).toString(36), 4);
      }
      __name(o, "o");
      function s() {
        return i = i < n ? i : 0, i++, i - 1;
      }
      __name(s, "s");
      function a() {
        var m = "c", h = (/* @__PURE__ */ new Date()).getTime().toString(36), E = Pt(s().toString(36), 4), N = t(), $ = o() + o();
        return m + h + E + N + $;
      }
      __name(a, "a");
      return a.fingerprint = t, a.isCuid = An, a;
    }
    __name(Fi, "Fi");
    var nd = Fi(Li);
    var Qa = nd;
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Rn = BigInt(4294967295);
    var Ja = BigInt(32);
    function id(t, e = false) {
      return e ? { h: Number(t & Rn), l: Number(t >> Ja & Rn) } : { h: Number(t >> Ja & Rn) | 0, l: Number(t & Rn) | 0 };
    }
    __name(id, "id");
    function Ga(t, e = false) {
      let r = t.length, n = new Uint32Array(r), i = new Uint32Array(r);
      for (let o = 0; o < r; o++) {
        let { h: s, l: a } = id(t[o], e);
        [n[o], i[o]] = [s, a];
      }
      return [n, i];
    }
    __name(Ga, "Ga");
    var Ha = /* @__PURE__ */ __name((t, e, r) => t << r | e >>> 32 - r, "Ha");
    var za = /* @__PURE__ */ __name((t, e, r) => e << r | t >>> 32 - r, "za");
    var Wa = /* @__PURE__ */ __name((t, e, r) => e << r - 32 | t >>> 64 - r, "Wa");
    var Ka = /* @__PURE__ */ __name((t, e, r) => t << r - 32 | e >>> 64 - r, "Ka");
    u();
    l();
    c();
    p();
    d();
    function od(t) {
      return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in t && t.BYTES_PER_ELEMENT === 1;
    }
    __name(od, "od");
    function Cn(t, e = "") {
      if (typeof t != "number") {
        let r = e && `"${e}" `;
        throw new TypeError(`${r}expected number, got ${typeof t}`);
      }
      if (!Number.isSafeInteger(t) || t < 0) {
        let r = e && `"${e}" `;
        throw new RangeError(`${r}expected integer >= 0, got ${t}`);
      }
    }
    __name(Cn, "Cn");
    function In(t, e, r = "") {
      let n = od(t), i = t?.length, o = e !== void 0;
      if (!n || o && i !== e) {
        let s = r && `"${r}" `, a = o ? ` of length ${e}` : "", m = n ? `length=${i}` : `type=${typeof t}`, h = s + "expected Uint8Array" + a + ", got " + m;
        throw n ? new RangeError(h) : new TypeError(h);
      }
      return t;
    }
    __name(In, "In");
    function $i(t, e = true) {
      if (t.destroyed) throw new Error("Hash instance has been destroyed");
      if (e && t.finished) throw new Error("Hash#digest() has already been called");
    }
    __name($i, "$i");
    function Xa(t, e) {
      In(t, void 0, "digestInto() output");
      let r = e.outputLen;
      if (t.length < r) throw new RangeError('"digestInto() output" expected to be of length >=' + r);
    }
    __name(Xa, "Xa");
    function Za(t) {
      return new Uint32Array(t.buffer, t.byteOffset, Math.floor(t.byteLength / 4));
    }
    __name(Za, "Za");
    function Ui(...t) {
      for (let e = 0; e < t.length; e++) t[e].fill(0);
    }
    __name(Ui, "Ui");
    var sd = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
    function ad(t) {
      return t << 24 & 4278190080 | t << 8 & 16711680 | t >>> 8 & 65280 | t >>> 24 & 255;
    }
    __name(ad, "ad");
    function ud(t) {
      for (let e = 0; e < t.length; e++) t[e] = ad(t[e]);
      return t;
    }
    __name(ud, "ud");
    var Vi = sd ? (t) => t : ud;
    function Ya(t, e = {}) {
      let r = /* @__PURE__ */ __name((i, o) => t(o).update(i).digest(), "r"), n = t(void 0);
      return r.outputLen = n.outputLen, r.blockLen = n.blockLen, r.canXOF = n.canXOF, r.create = (i) => t(i), Object.assign(r, e), Object.freeze(r);
    }
    __name(Ya, "Ya");
    var eu = /* @__PURE__ */ __name((t) => ({ oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, t]) }), "eu");
    var ld = BigInt(0);
    var kr = BigInt(1);
    var cd = BigInt(2);
    var pd = BigInt(7);
    var dd = BigInt(256);
    var md = BigInt(113);
    var nu = [];
    var iu = [];
    var ou = [];
    for (let t = 0, e = kr, r = 1, n = 0; t < 24; t++) {
      [r, n] = [n, (2 * r + 3 * n) % 5], nu.push(2 * (5 * n + r)), iu.push((t + 1) * (t + 2) / 2 % 64);
      let i = ld;
      for (let o = 0; o < 7; o++) e = (e << kr ^ (e >> pd) * md) % dd, e & cd && (i ^= kr << (kr << BigInt(o)) - kr);
      ou.push(i);
    }
    var su = Ga(ou, true);
    var fd = su[0];
    var gd = su[1];
    var tu = /* @__PURE__ */ __name((t, e, r) => r > 32 ? Wa(t, e, r) : Ha(t, e, r), "tu");
    var ru = /* @__PURE__ */ __name((t, e, r) => r > 32 ? Ka(t, e, r) : za(t, e, r), "ru");
    function hd(t, e = 24) {
      if (Cn(e, "rounds"), e < 1 || e > 24) throw new Error('"rounds" expected integer 1..24');
      let r = new Uint32Array(5 * 2);
      for (let n = 24 - e; n < 24; n++) {
        for (let s = 0; s < 10; s++) r[s] = t[s] ^ t[s + 10] ^ t[s + 20] ^ t[s + 30] ^ t[s + 40];
        for (let s = 0; s < 10; s += 2) {
          let a = (s + 8) % 10, m = (s + 2) % 10, h = r[m], E = r[m + 1], N = tu(h, E, 1) ^ r[a], $ = ru(h, E, 1) ^ r[a + 1];
          for (let U = 0; U < 50; U += 10) t[s + U] ^= N, t[s + U + 1] ^= $;
        }
        let i = t[2], o = t[3];
        for (let s = 0; s < 24; s++) {
          let a = iu[s], m = tu(i, o, a), h = ru(i, o, a), E = nu[s];
          i = t[E], o = t[E + 1], t[E] = m, t[E + 1] = h;
        }
        for (let s = 0; s < 50; s += 10) {
          let a = t[s], m = t[s + 1], h = t[s + 2], E = t[s + 3];
          t[s] ^= ~t[s + 2] & t[s + 4], t[s + 1] ^= ~t[s + 3] & t[s + 5], t[s + 2] ^= ~t[s + 4] & t[s + 6], t[s + 3] ^= ~t[s + 5] & t[s + 7], t[s + 4] ^= ~t[s + 6] & t[s + 8], t[s + 5] ^= ~t[s + 7] & t[s + 9], t[s + 6] ^= ~t[s + 8] & a, t[s + 7] ^= ~t[s + 9] & m, t[s + 8] ^= ~a & h, t[s + 9] ^= ~m & E;
        }
        t[0] ^= fd[n], t[1] ^= gd[n];
      }
      Ui(r);
    }
    __name(hd, "hd");
    var qi = class t {
      static {
        __name(this, "t");
      }
      state;
      pos = 0;
      posOut = 0;
      finished = false;
      state32;
      destroyed = false;
      blockLen;
      suffix;
      outputLen;
      canXOF;
      enableXOF = false;
      rounds;
      constructor(e, r, n, i = false, o = 24) {
        if (this.blockLen = e, this.suffix = r, this.outputLen = n, this.enableXOF = i, this.canXOF = i, this.rounds = o, Cn(n, "outputLen"), !(0 < e && e < 200)) throw new Error("only keccak-f1600 function is supported");
        this.state = new Uint8Array(200), this.state32 = Za(this.state);
      }
      clone() {
        return this._cloneInto();
      }
      keccak() {
        Vi(this.state32), hd(this.state32, this.rounds), Vi(this.state32), this.posOut = 0, this.pos = 0;
      }
      update(e) {
        $i(this), In(e);
        let { blockLen: r, state: n } = this, i = e.length;
        for (let o = 0; o < i; ) {
          let s = Math.min(r - this.pos, i - o);
          for (let a = 0; a < s; a++) n[this.pos++] ^= e[o++];
          this.pos === r && this.keccak();
        }
        return this;
      }
      finish() {
        if (this.finished) return;
        this.finished = true;
        let { state: e, suffix: r, pos: n, blockLen: i } = this;
        e[n] ^= r, (r & 128) !== 0 && n === i - 1 && this.keccak(), e[i - 1] ^= 128, this.keccak();
      }
      writeInto(e) {
        $i(this, false), In(e), this.finish();
        let r = this.state, { blockLen: n } = this;
        for (let i = 0, o = e.length; i < o; ) {
          this.posOut >= n && this.keccak();
          let s = Math.min(n - this.posOut, o - i);
          e.set(r.subarray(this.posOut, this.posOut + s), i), this.posOut += s, i += s;
        }
        return e;
      }
      xofInto(e) {
        if (!this.enableXOF) throw new Error("XOF is not possible for this instance");
        return this.writeInto(e);
      }
      xof(e) {
        return Cn(e), this.xofInto(new Uint8Array(e));
      }
      digestInto(e) {
        if (Xa(e, this), this.finished) throw new Error("digest() was already called");
        this.writeInto(e.subarray(0, this.outputLen)), this.destroy();
      }
      digest() {
        let e = new Uint8Array(this.outputLen);
        return this.digestInto(e), e;
      }
      destroy() {
        this.destroyed = true, Ui(this.state);
      }
      _cloneInto(e) {
        let { blockLen: r, suffix: n, outputLen: i, rounds: o, enableXOF: s } = this;
        return e ||= new t(r, n, i, s, o), e.blockLen = r, e.state32.set(this.state32), e.pos = this.pos, e.posOut = this.posOut, e.finished = this.finished, e.rounds = o, e.suffix = n, e.outputLen = i, e.enableXOF = s, e.canXOF = this.canXOF, e.destroyed = this.destroyed, e;
      }
    };
    var yd = /* @__PURE__ */ __name((t, e, r, n = {}) => Ya(() => new qi(e, t, r), n), "yd");
    var au = yd(6, 72, 64, eu(10));
    u();
    l();
    c();
    p();
    d();
    var wd = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
    var Bi = Math.ceil;
    var qe = Math.floor;
    var Oe = "[BigNumber Error] ";
    var uu = Oe + "Number primitive has more than 15 significant digits: ";
    var He = 1e14;
    var H = 14;
    var ji = 9007199254740991;
    var Qi = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12, 1e13];
    var ft = 1e7;
    var xe = 1e9;
    function lu(t) {
      var e, r, n, i = L.prototype = { constructor: L, toString: null, valueOf: null }, o = new L(1), s = 20, a = 4, m = -7, h = 21, E = -1e7, N = 1e7, $ = false, U = 1, B = 0, q = { prefix: "", groupSize: 3, secondaryGroupSize: 0, groupSeparator: ",", decimalSeparator: ".", fractionGroupSize: 0, fractionGroupSeparator: "\xA0", suffix: "" }, J = "0123456789abcdefghijklmnopqrstuvwxyz", Z = true;
      function L(f, g) {
        var y, k, P, O, _, R, I, M, D = this;
        if (!(D instanceof L)) return new L(f, g);
        if (g == null) {
          if (f && f._isBigNumber === true) {
            D.s = f.s, !f.c || f.e > N ? D.c = D.e = null : f.e < E ? D.c = [D.e = 0] : (D.e = f.e, D.c = f.c.slice());
            return;
          }
          if ((R = typeof f == "number") && f * 0 == 0) {
            if (D.s = 1 / f < 0 ? (f = -f, -1) : 1, f === ~~f) {
              for (O = 0, _ = f; _ >= 10; _ /= 10, O++) ;
              O > N ? D.c = D.e = null : (D.e = O, D.c = [f]);
              return;
            }
            M = String(f);
          } else {
            if (!wd.test(M = String(f))) return n(D, M, R);
            D.s = M.charCodeAt(0) == 45 ? (M = M.slice(1), -1) : 1;
          }
          (O = M.indexOf(".")) > -1 && (M = M.replace(".", "")), (_ = M.search(/e/i)) > 0 ? (O < 0 && (O = _), O += +M.slice(_ + 1), M = M.substring(0, _)) : O < 0 && (O = M.length);
        } else {
          if (ae(g, 2, J.length, "Base"), g == 10 && Z) return D = new L(f), Se(D, s + D.e + 1, a);
          if (M = String(f), R = typeof f == "number") {
            if (f * 0 != 0) return n(D, M, R, g);
            if (D.s = 1 / f < 0 ? (M = M.slice(1), -1) : 1, L.DEBUG && M.replace(/^0\.0*|\./, "").length > 15) throw Error(uu + f);
          } else D.s = M.charCodeAt(0) === 45 ? (M = M.slice(1), -1) : 1;
          for (y = J.slice(0, g), O = _ = 0, I = M.length; _ < I; _++) if (y.indexOf(k = M.charAt(_)) < 0) {
            if (k == ".") {
              if (_ > O) {
                O = I;
                continue;
              }
            } else if (!P && (M == M.toUpperCase() && (M = M.toLowerCase()) || M == M.toLowerCase() && (M = M.toUpperCase()))) {
              P = true, _ = -1, O = 0;
              continue;
            }
            return n(D, String(f), R, g);
          }
          R = false, M = r(M, g, 10, D.s), (O = M.indexOf(".")) > -1 ? M = M.replace(".", "") : O = M.length;
        }
        for (_ = 0; M.charCodeAt(_) === 48; _++) ;
        for (I = M.length; M.charCodeAt(--I) === 48; ) ;
        if (M = M.slice(_, ++I)) {
          if (I -= _, R && L.DEBUG && I > 15 && (f > ji || f !== qe(f))) throw Error(uu + D.s * f);
          if ((O = O - _ - 1) > N) D.c = D.e = null;
          else if (O < E) D.c = [D.e = 0];
          else {
            if (D.e = O, D.c = [], _ = (O + 1) % H, O < 0 && (_ += H), _ < I) {
              for (_ && D.c.push(+M.slice(0, _)), I -= H; _ < I; ) D.c.push(+M.slice(_, _ += H));
              _ = H - (M = M.slice(_)).length;
            } else _ -= I;
            for (; _--; M += "0") ;
            D.c.push(+M);
          }
        } else D.c = [D.e = 0];
      }
      __name(L, "L");
      L.clone = lu, L.ROUND_UP = 0, L.ROUND_DOWN = 1, L.ROUND_CEIL = 2, L.ROUND_FLOOR = 3, L.ROUND_HALF_UP = 4, L.ROUND_HALF_DOWN = 5, L.ROUND_HALF_EVEN = 6, L.ROUND_HALF_CEIL = 7, L.ROUND_HALF_FLOOR = 8, L.EUCLID = 9, L.config = L.set = function(f) {
        var g, y;
        if (f != null) if (typeof f == "object") {
          if (f.hasOwnProperty(g = "DECIMAL_PLACES") && (y = f[g], ae(y, 0, xe, g), s = y), f.hasOwnProperty(g = "ROUNDING_MODE") && (y = f[g], ae(y, 0, 8, g), a = y), f.hasOwnProperty(g = "EXPONENTIAL_AT") && (y = f[g], y && y.pop ? (ae(y[0], -xe, 0, g), ae(y[1], 0, xe, g), m = y[0], h = y[1]) : (ae(y, -xe, xe, g), m = -(h = y < 0 ? -y : y))), f.hasOwnProperty(g = "RANGE")) if (y = f[g], y && y.pop) ae(y[0], -xe, -1, g), ae(y[1], 1, xe, g), E = y[0], N = y[1];
          else if (ae(y, -xe, xe, g), y) E = -(N = y < 0 ? -y : y);
          else throw Error(Oe + g + " cannot be zero: " + y);
          if (f.hasOwnProperty(g = "CRYPTO")) if (y = f[g], y === !!y) if (y) if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) $ = y;
          else throw $ = !y, Error(Oe + "crypto unavailable");
          else $ = y;
          else throw Error(Oe + g + " not true or false: " + y);
          if (f.hasOwnProperty(g = "MODULO_MODE") && (y = f[g], ae(y, 0, 9, g), U = y), f.hasOwnProperty(g = "POW_PRECISION") && (y = f[g], ae(y, 0, xe, g), B = y), f.hasOwnProperty(g = "FORMAT")) if (y = f[g], typeof y == "object") q = y;
          else throw Error(Oe + g + " not an object: " + y);
          if (f.hasOwnProperty(g = "ALPHABET")) if (y = f[g], typeof y == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(y)) Z = y.slice(0, 10) == "0123456789", J = y;
          else throw Error(Oe + g + " invalid: " + y);
        } else throw Error(Oe + "Object expected: " + f);
        return { DECIMAL_PLACES: s, ROUNDING_MODE: a, EXPONENTIAL_AT: [m, h], RANGE: [E, N], CRYPTO: $, MODULO_MODE: U, POW_PRECISION: B, FORMAT: q, ALPHABET: J };
      }, L.isBigNumber = function(f) {
        if (!f || f._isBigNumber !== true) return false;
        if (!L.DEBUG) return true;
        var g, y, k = f.c, P = f.e, O = f.s;
        e: if ({}.toString.call(k) == "[object Array]") {
          if ((O === 1 || O === -1) && P >= -xe && P <= xe && P === qe(P)) {
            if (k[0] === 0) {
              if (P === 0 && k.length === 1) return true;
              break e;
            }
            if (g = (P + 1) % H, g < 1 && (g += H), String(k[0]).length == g) {
              for (g = 0; g < k.length; g++) if (y = k[g], y < 0 || y >= He || y !== qe(y)) break e;
              if (y !== 0) return true;
            }
          }
        } else if (k === null && P === null && (O === null || O === 1 || O === -1)) return true;
        throw Error(Oe + "Invalid BigNumber: " + f);
      }, L.maximum = L.max = function() {
        return ce(arguments, -1);
      }, L.minimum = L.min = function() {
        return ce(arguments, 1);
      }, L.random = (function() {
        var f = 9007199254740992, g = Math.random() * f & 2097151 ? function() {
          return qe(Math.random() * f);
        } : function() {
          return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0);
        };
        return function(y) {
          var k, P, O, _, R, I = 0, M = [], D = new L(o);
          if (y == null ? y = s : ae(y, 0, xe), _ = Bi(y / H), $) if (crypto.getRandomValues) {
            for (k = crypto.getRandomValues(new Uint32Array(_ *= 2)); I < _; ) R = k[I] * 131072 + (k[I + 1] >>> 11), R >= 9e15 ? (P = crypto.getRandomValues(new Uint32Array(2)), k[I] = P[0], k[I + 1] = P[1]) : (M.push(R % 1e14), I += 2);
            I = _ / 2;
          } else if (crypto.randomBytes) {
            for (k = crypto.randomBytes(_ *= 7); I < _; ) R = (k[I] & 31) * 281474976710656 + k[I + 1] * 1099511627776 + k[I + 2] * 4294967296 + k[I + 3] * 16777216 + (k[I + 4] << 16) + (k[I + 5] << 8) + k[I + 6], R >= 9e15 ? crypto.randomBytes(7).copy(k, I) : (M.push(R % 1e14), I += 7);
            I = _ / 7;
          } else throw $ = false, Error(Oe + "crypto unavailable");
          if (!$) for (; I < _; ) R = g(), R < 9e15 && (M[I++] = R % 1e14);
          for (_ = M[--I], y %= H, _ && y && (R = Qi[H - y], M[I] = qe(_ / R) * R); M[I] === 0; M.pop(), I--) ;
          if (I < 0) M = [O = 0];
          else {
            for (O = -1; M[0] === 0; M.splice(0, 1), O -= H) ;
            for (I = 1, R = M[0]; R >= 10; R /= 10, I++) ;
            I < H && (O -= H - I);
          }
          return D.e = O, D.c = M, D;
        };
      })(), L.sum = function() {
        for (var f = 1, g = arguments, y = new L(g[0]); f < g.length; ) y = y.plus(g[f++]);
        return y;
      }, r = /* @__PURE__ */ (function() {
        var f = "0123456789";
        function g(y, k, P, O) {
          for (var _, R = [0], I, M = 0, D = y.length; M < D; ) {
            for (I = R.length; I--; R[I] *= k) ;
            for (R[0] += O.indexOf(y.charAt(M++)), _ = 0; _ < R.length; _++) R[_] > P - 1 && (R[_ + 1] == null && (R[_ + 1] = 0), R[_ + 1] += R[_] / P | 0, R[_] %= P);
          }
          return R.reverse();
        }
        __name(g, "g");
        return function(y, k, P, O, _) {
          var R, I, M, D, F, j, Q, X, ue = y.indexOf("."), fe = s, W = a;
          for (ue >= 0 && (D = B, B = 0, y = y.replace(".", ""), X = new L(k), j = X.pow(y.length - ue), B = D, X.c = g(at(Ve(j.c), j.e, "0"), 10, P, f), X.e = X.c.length), Q = g(y, k, P, _ ? (R = J, f) : (R = f, J)), M = D = Q.length; Q[--D] == 0; Q.pop()) ;
          if (!Q[0]) return R.charAt(0);
          if (ue < 0 ? --M : (j.c = Q, j.e = M, j.s = O, j = e(j, X, fe, W, P), Q = j.c, F = j.r, M = j.e), I = M + fe + 1, ue = Q[I], D = P / 2, F = F || I < 0 || Q[I + 1] != null, F = W < 4 ? (ue != null || F) && (W == 0 || W == (j.s < 0 ? 3 : 2)) : ue > D || ue == D && (W == 4 || F || W == 6 && Q[I - 1] & 1 || W == (j.s < 0 ? 8 : 7)), I < 1 || !Q[0]) y = F ? at(R.charAt(1), -fe, R.charAt(0)) : R.charAt(0);
          else {
            if (Q.length = I, F) for (--P; ++Q[--I] > P; ) Q[I] = 0, I || (++M, Q = [1].concat(Q));
            for (D = Q.length; !Q[--D]; ) ;
            for (ue = 0, y = ""; ue <= D; y += R.charAt(Q[ue++])) ;
            y = at(y, M, R.charAt(0));
          }
          return y;
        };
      })(), e = /* @__PURE__ */ (function() {
        function f(k, P, O) {
          var _, R, I, M, D = 0, F = k.length, j = P % ft, Q = P / ft | 0;
          for (k = k.slice(); F--; ) I = k[F] % ft, M = k[F] / ft | 0, _ = Q * I + M * j, R = j * I + _ % ft * ft + D, D = (R / O | 0) + (_ / ft | 0) + Q * M, k[F] = R % O;
          return D && (k = [D].concat(k)), k;
        }
        __name(f, "f");
        function g(k, P, O, _) {
          var R, I;
          if (O != _) I = O > _ ? 1 : -1;
          else for (R = I = 0; R < O; R++) if (k[R] != P[R]) {
            I = k[R] > P[R] ? 1 : -1;
            break;
          }
          return I;
        }
        __name(g, "g");
        function y(k, P, O, _) {
          for (var R = 0; O--; ) k[O] -= R, R = k[O] < P[O] ? 1 : 0, k[O] = R * _ + k[O] - P[O];
          for (; !k[0] && k.length > 1; k.splice(0, 1)) ;
        }
        __name(y, "y");
        return function(k, P, O, _, R) {
          var I, M, D, F, j, Q, X, ue, fe, W, ee, Ae, jr, ei, ti, ze, sr, Le = k.s == P.s ? 1 : -1, Re = k.c, le = P.c;
          if (!Re || !Re[0] || !le || !le[0]) return new L(!k.s || !P.s || (Re ? le && Re[0] == le[0] : !le) ? NaN : Re && Re[0] == 0 || !le ? Le * 0 : Le / 0);
          for (ue = new L(Le), fe = ue.c = [], M = k.e - P.e, Le = O + M + 1, R || (R = He, M = Be(k.e / H) - Be(P.e / H), Le = Le / H | 0), D = 0; le[D] == (Re[D] || 0); D++) ;
          if (le[D] > (Re[D] || 0) && M--, Le < 0) fe.push(1), F = true;
          else {
            for (ei = Re.length, ze = le.length, D = 0, Le += 2, j = qe(R / (le[0] + 1)), j > 1 && (le = f(le, j, R), Re = f(Re, j, R), ze = le.length, ei = Re.length), jr = ze, W = Re.slice(0, ze), ee = W.length; ee < ze; W[ee++] = 0) ;
            sr = le.slice(), sr = [0].concat(sr), ti = le[0], le[1] >= R / 2 && ti++;
            do {
              if (j = 0, I = g(le, W, ze, ee), I < 0) {
                if (Ae = W[0], ze != ee && (Ae = Ae * R + (W[1] || 0)), j = qe(Ae / ti), j > 1) for (j >= R && (j = R - 1), Q = f(le, j, R), X = Q.length, ee = W.length; g(Q, W, X, ee) == 1; ) j--, y(Q, ze < X ? sr : le, X, R), X = Q.length, I = 1;
                else j == 0 && (I = j = 1), Q = le.slice(), X = Q.length;
                if (X < ee && (Q = [0].concat(Q)), y(W, Q, ee, R), ee = W.length, I == -1) for (; g(le, W, ze, ee) < 1; ) j++, y(W, ze < ee ? sr : le, ee, R), ee = W.length;
              } else I === 0 && (j++, W = [0]);
              fe[D++] = j, W[0] ? W[ee++] = Re[jr] || 0 : (W = [Re[jr]], ee = 1);
            } while ((jr++ < ei || W[0] != null) && Le--);
            F = W[0] != null, fe[0] || fe.splice(0, 1);
          }
          if (R == He) {
            for (D = 1, Le = fe[0]; Le >= 10; Le /= 10, D++) ;
            Se(ue, O + (ue.e = D + M * H - 1) + 1, _, F);
          } else ue.e = M, ue.r = +F;
          return ue;
        };
      })();
      function z(f, g, y, k) {
        var P, O, _, R, I;
        if (y == null ? y = a : ae(y, 0, 8), !f.c) return f.toString();
        if (P = f.c[0], _ = f.e, g == null) I = Ve(f.c), I = k == 1 || k == 2 && (_ <= m || _ >= h) ? On(I, _) : at(I, _, "0");
        else if (f = Se(new L(f), g, y), O = f.e, I = Ve(f.c), R = I.length, k == 1 || k == 2 && (g <= O || O <= m)) {
          for (; R < g; I += "0", R++) ;
          I = On(I, O);
        } else if (g -= _ + (k === 2 && O > _), I = at(I, O, "0"), O + 1 > R) {
          if (--g > 0) for (I += "."; g--; I += "0") ;
        } else if (g += O - R, g > 0) for (O + 1 == R && (I += "."); g--; I += "0") ;
        return f.s < 0 && P ? "-" + I : I;
      }
      __name(z, "z");
      function ce(f, g) {
        for (var y, k, P = 1, O = new L(f[0]); P < f.length; P++) k = new L(f[P]), (!k.s || (y = Tt(O, k)) === g || y === 0 && O.s === g) && (O = k);
        return O;
      }
      __name(ce, "ce");
      function Ie(f, g, y) {
        for (var k = 1, P = g.length; !g[--P]; g.pop()) ;
        for (P = g[0]; P >= 10; P /= 10, k++) ;
        return (y = k + y * H - 1) > N ? f.c = f.e = null : y < E ? f.c = [f.e = 0] : (f.e = y, f.c = g), f;
      }
      __name(Ie, "Ie");
      n = /* @__PURE__ */ (function() {
        var f = /^(-?)0([xbo])(?=\w[\w.]*$)/i, g = /^([^.]+)\.$/, y = /^\.([^.]+)$/, k = /^-?(Infinity|NaN)$/, P = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
        return function(O, _, R, I) {
          var M, D = R ? _ : _.replace(P, "");
          if (k.test(D)) O.s = isNaN(D) ? null : D < 0 ? -1 : 1;
          else {
            if (!R && (D = D.replace(f, function(F, j, Q) {
              return M = (Q = Q.toLowerCase()) == "x" ? 16 : Q == "b" ? 2 : 8, !I || I == M ? j : F;
            }), I && (M = I, D = D.replace(g, "$1").replace(y, "0.$1")), _ != D)) return new L(D, M);
            if (L.DEBUG) throw Error(Oe + "Not a" + (I ? " base " + I : "") + " number: " + _);
            O.s = null;
          }
          O.c = O.e = null;
        };
      })();
      function Se(f, g, y, k) {
        var P, O, _, R, I, M, D, F = f.c, j = Qi;
        if (F) {
          e: {
            for (P = 1, R = F[0]; R >= 10; R /= 10, P++) ;
            if (O = g - P, O < 0) O += H, _ = g, I = F[M = 0], D = qe(I / j[P - _ - 1] % 10);
            else if (M = Bi((O + 1) / H), M >= F.length) if (k) {
              for (; F.length <= M; F.push(0)) ;
              I = D = 0, P = 1, O %= H, _ = O - H + 1;
            } else break e;
            else {
              for (I = R = F[M], P = 1; R >= 10; R /= 10, P++) ;
              O %= H, _ = O - H + P, D = _ < 0 ? 0 : qe(I / j[P - _ - 1] % 10);
            }
            if (k = k || g < 0 || F[M + 1] != null || (_ < 0 ? I : I % j[P - _ - 1]), k = y < 4 ? (D || k) && (y == 0 || y == (f.s < 0 ? 3 : 2)) : D > 5 || D == 5 && (y == 4 || k || y == 6 && (O > 0 ? _ > 0 ? I / j[P - _] : 0 : F[M - 1]) % 10 & 1 || y == (f.s < 0 ? 8 : 7)), g < 1 || !F[0]) return F.length = 0, k ? (g -= f.e + 1, F[0] = j[(H - g % H) % H], f.e = -g || 0) : F[0] = f.e = 0, f;
            if (O == 0 ? (F.length = M, R = 1, M--) : (F.length = M + 1, R = j[H - O], F[M] = _ > 0 ? qe(I / j[P - _] % j[_]) * R : 0), k) for (; ; ) if (M == 0) {
              for (O = 1, _ = F[0]; _ >= 10; _ /= 10, O++) ;
              for (_ = F[0] += R, R = 1; _ >= 10; _ /= 10, R++) ;
              O != R && (f.e++, F[0] == He && (F[0] = 1));
              break;
            } else {
              if (F[M] += R, F[M] != He) break;
              F[M--] = 0, R = 1;
            }
            for (O = F.length; F[--O] === 0; F.pop()) ;
          }
          f.e > N ? f.c = f.e = null : f.e < E && (f.c = [f.e = 0]);
        }
        return f;
      }
      __name(Se, "Se");
      function pe(f) {
        var g, y = f.e;
        return y === null ? f.toString() : (g = Ve(f.c), g = y <= m || y >= h ? On(g, y) : at(g, y, "0"), f.s < 0 ? "-" + g : g);
      }
      __name(pe, "pe");
      return i.absoluteValue = i.abs = function() {
        var f = new L(this);
        return f.s < 0 && (f.s = 1), f;
      }, i.comparedTo = function(f, g) {
        return Tt(this, new L(f, g));
      }, i.decimalPlaces = i.dp = function(f, g) {
        var y, k, P, O = this;
        if (f != null) return ae(f, 0, xe), g == null ? g = a : ae(g, 0, 8), Se(new L(O), f + O.e + 1, g);
        if (!(y = O.c)) return null;
        if (k = ((P = y.length - 1) - Be(this.e / H)) * H, P = y[P]) for (; P % 10 == 0; P /= 10, k--) ;
        return k < 0 && (k = 0), k;
      }, i.dividedBy = i.div = function(f, g) {
        return e(this, new L(f, g), s, a);
      }, i.dividedToIntegerBy = i.idiv = function(f, g) {
        return e(this, new L(f, g), 0, 1);
      }, i.exponentiatedBy = i.pow = function(f, g) {
        var y, k, P, O, _, R, I, M, D, F = this;
        if (f = new L(f), f.c && !f.isInteger()) throw Error(Oe + "Exponent not an integer: " + pe(f));
        if (g != null && (g = new L(g)), R = f.e > 14, !F.c || !F.c[0] || F.c[0] == 1 && !F.e && F.c.length == 1 || !f.c || !f.c[0]) return D = new L(Math.pow(+pe(F), R ? f.s * (2 - kn(f)) : +pe(f))), g ? D.mod(g) : D;
        if (I = f.s < 0, g) {
          if (g.c ? !g.c[0] : !g.s) return new L(NaN);
          k = !I && F.isInteger() && g.isInteger(), k && (F = F.mod(g));
        } else {
          if (f.e > 9 && (F.e > 0 || F.e < -1 || (F.e == 0 ? F.c[0] > 1 || R && F.c[1] >= 24e7 : F.c[0] < 8e13 || R && F.c[0] <= 9999975e7))) return O = F.s < 0 && kn(f) ? -0 : 0, F.e > -1 && (O = 1 / O), new L(I ? 1 / O : O);
          B && (O = Bi(B / H + 2));
        }
        for (R ? (y = new L(0.5), I && (f.s = 1), M = kn(f)) : (P = Math.abs(+pe(f)), M = P % 2), D = new L(o); ; ) {
          if (M) {
            if (D = D.times(F), !D.c) break;
            O ? D.c.length > O && (D.c.length = O) : k && (D = D.mod(g));
          }
          if (P) {
            if (P = qe(P / 2), P === 0) break;
            M = P % 2;
          } else if (f = f.times(y), Se(f, f.e + 1, 1), f.e > 14) M = kn(f);
          else {
            if (P = +pe(f), P === 0) break;
            M = P % 2;
          }
          F = F.times(F), O ? F.c && F.c.length > O && (F.c.length = O) : k && (F = F.mod(g));
        }
        return k ? D : (I && (D = o.div(D)), g ? D.mod(g) : O ? Se(D, B, a, _) : D);
      }, i.integerValue = function(f) {
        var g = new L(this);
        return f == null ? f = a : ae(f, 0, 8), Se(g, g.e + 1, f);
      }, i.isEqualTo = i.eq = function(f, g) {
        return Tt(this, new L(f, g)) === 0;
      }, i.isFinite = function() {
        return !!this.c;
      }, i.isGreaterThan = i.gt = function(f, g) {
        return Tt(this, new L(f, g)) > 0;
      }, i.isGreaterThanOrEqualTo = i.gte = function(f, g) {
        return (g = Tt(this, new L(f, g))) === 1 || g === 0;
      }, i.isInteger = function() {
        return !!this.c && Be(this.e / H) > this.c.length - 2;
      }, i.isLessThan = i.lt = function(f, g) {
        return Tt(this, new L(f, g)) < 0;
      }, i.isLessThanOrEqualTo = i.lte = function(f, g) {
        return (g = Tt(this, new L(f, g))) === -1 || g === 0;
      }, i.isNaN = function() {
        return !this.s;
      }, i.isNegative = function() {
        return this.s < 0;
      }, i.isPositive = function() {
        return this.s > 0;
      }, i.isZero = function() {
        return !!this.c && this.c[0] == 0;
      }, i.minus = function(f, g) {
        var y, k, P, O, _ = this, R = _.s;
        if (f = new L(f, g), g = f.s, !R || !g) return new L(NaN);
        if (R != g) return f.s = -g, _.plus(f);
        var I = _.e / H, M = f.e / H, D = _.c, F = f.c;
        if (!I || !M) {
          if (!D || !F) return D ? (f.s = -g, f) : new L(F ? _ : NaN);
          if (!D[0] || !F[0]) return F[0] ? (f.s = -g, f) : new L(D[0] ? _ : a == 3 ? -0 : 0);
        }
        if (I = Be(I), M = Be(M), D = D.slice(), R = I - M) {
          for ((O = R < 0) ? (R = -R, P = D) : (M = I, P = F), P.reverse(), g = R; g--; P.push(0)) ;
          P.reverse();
        } else for (k = (O = (R = D.length) < (g = F.length)) ? R : g, R = g = 0; g < k; g++) if (D[g] != F[g]) {
          O = D[g] < F[g];
          break;
        }
        if (O && (P = D, D = F, F = P, f.s = -f.s), g = (k = F.length) - (y = D.length), g > 0) for (; g--; D[y++] = 0) ;
        for (g = He - 1; k > R; ) {
          if (D[--k] < F[k]) {
            for (y = k; y && !D[--y]; D[y] = g) ;
            --D[y], D[k] += He;
          }
          D[k] -= F[k];
        }
        for (; D[0] == 0; D.splice(0, 1), --M) ;
        return D[0] ? Ie(f, D, M) : (f.s = a == 3 ? -1 : 1, f.c = [f.e = 0], f);
      }, i.modulo = i.mod = function(f, g) {
        var y, k, P = this;
        return f = new L(f, g), !P.c || !f.s || f.c && !f.c[0] ? new L(NaN) : !f.c || P.c && !P.c[0] ? new L(P) : (U == 9 ? (k = f.s, f.s = 1, y = e(P, f, 0, 3), f.s = k, y.s *= k) : y = e(P, f, 0, U), f = P.minus(y.times(f)), !f.c[0] && U == 1 && (f.s = P.s), f);
      }, i.multipliedBy = i.times = function(f, g) {
        var y, k, P, O, _, R, I, M, D, F, j, Q, X, ue, fe, W = this, ee = W.c, Ae = (f = new L(f, g)).c;
        if (!ee || !Ae || !ee[0] || !Ae[0]) return !W.s || !f.s || ee && !ee[0] && !Ae || Ae && !Ae[0] && !ee ? f.c = f.e = f.s = null : (f.s *= W.s, !ee || !Ae ? f.c = f.e = null : (f.c = [0], f.e = 0)), f;
        for (k = Be(W.e / H) + Be(f.e / H), f.s *= W.s, I = ee.length, F = Ae.length, I < F && (X = ee, ee = Ae, Ae = X, P = I, I = F, F = P), P = I + F, X = []; P--; X.push(0)) ;
        for (ue = He, fe = ft, P = F; --P >= 0; ) {
          for (y = 0, j = Ae[P] % fe, Q = Ae[P] / fe | 0, _ = I, O = P + _; O > P; ) M = ee[--_] % fe, D = ee[_] / fe | 0, R = Q * M + D * j, M = j * M + R % fe * fe + X[O] + y, y = (M / ue | 0) + (R / fe | 0) + Q * D, X[O--] = M % ue;
          X[O] = y;
        }
        return y ? ++k : X.splice(0, 1), Ie(f, X, k);
      }, i.negated = function() {
        var f = new L(this);
        return f.s = -f.s || null, f;
      }, i.plus = function(f, g) {
        var y, k = this, P = k.s;
        if (f = new L(f, g), g = f.s, !P || !g) return new L(NaN);
        if (P != g) return f.s = -g, k.minus(f);
        var O = k.e / H, _ = f.e / H, R = k.c, I = f.c;
        if (!O || !_) {
          if (!R || !I) return new L(P / 0);
          if (!R[0] || !I[0]) return I[0] ? f : new L(R[0] ? k : P * 0);
        }
        if (O = Be(O), _ = Be(_), R = R.slice(), P = O - _) {
          for (P > 0 ? (_ = O, y = I) : (P = -P, y = R), y.reverse(); P--; y.push(0)) ;
          y.reverse();
        }
        for (P = R.length, g = I.length, P - g < 0 && (y = I, I = R, R = y, g = P), P = 0; g; ) P = (R[--g] = R[g] + I[g] + P) / He | 0, R[g] = He === R[g] ? 0 : R[g] % He;
        return P && (R = [P].concat(R), ++_), Ie(f, R, _);
      }, i.precision = i.sd = function(f, g) {
        var y, k, P, O = this;
        if (f != null && f !== !!f) return ae(f, 1, xe), g == null ? g = a : ae(g, 0, 8), Se(new L(O), f, g);
        if (!(y = O.c)) return null;
        if (P = y.length - 1, k = P * H + 1, P = y[P]) {
          for (; P % 10 == 0; P /= 10, k--) ;
          for (P = y[0]; P >= 10; P /= 10, k++) ;
        }
        return f && O.e + 1 > k && (k = O.e + 1), k;
      }, i.shiftedBy = function(f) {
        return ae(f, -ji, ji), this.times("1e" + f);
      }, i.squareRoot = i.sqrt = function() {
        var f, g, y, k, P, O = this, _ = O.c, R = O.s, I = O.e, M = s + 4, D = new L("0.5");
        if (R !== 1 || !_ || !_[0]) return new L(!R || R < 0 && (!_ || _[0]) ? NaN : _ ? O : 1 / 0);
        if (R = Math.sqrt(+pe(O)), R == 0 || R == 1 / 0 ? (g = Ve(_), (g.length + I) % 2 == 0 && (g += "0"), R = Math.sqrt(+g), I = Be((I + 1) / 2) - (I < 0 || I % 2), R == 1 / 0 ? g = "5e" + I : (g = R.toExponential(), g = g.slice(0, g.indexOf("e") + 1) + I), y = new L(g)) : y = new L(R + ""), y.c[0]) {
          for (I = y.e, R = I + M, R < 3 && (R = 0); ; ) if (P = y, y = D.times(P.plus(e(O, P, M, 1))), Ve(P.c).slice(0, R) === (g = Ve(y.c)).slice(0, R)) if (y.e < I && --R, g = g.slice(R - 3, R + 1), g == "9999" || !k && g == "4999") {
            if (!k && (Se(P, P.e + s + 2, 0), P.times(P).eq(O))) {
              y = P;
              break;
            }
            M += 4, R += 4, k = 1;
          } else {
            (!+g || !+g.slice(1) && g.charAt(0) == "5") && (Se(y, y.e + s + 2, 1), f = !y.times(y).eq(O));
            break;
          }
        }
        return Se(y, y.e + s + 1, a, f);
      }, i.toExponential = function(f, g) {
        return f != null && (ae(f, 0, xe), f++), z(this, f, g, 1);
      }, i.toFixed = function(f, g) {
        return f != null && (ae(f, 0, xe), f = f + this.e + 1), z(this, f, g);
      }, i.toFormat = function(f, g, y) {
        var k, P = this;
        if (y == null) f != null && g && typeof g == "object" ? (y = g, g = null) : f && typeof f == "object" ? (y = f, f = g = null) : y = q;
        else if (typeof y != "object") throw Error(Oe + "Argument not an object: " + y);
        if (k = P.toFixed(f, g), P.c) {
          var O, _ = k.split("."), R = +y.groupSize, I = +y.secondaryGroupSize, M = y.groupSeparator || "", D = _[0], F = _[1], j = P.s < 0, Q = j ? D.slice(1) : D, X = Q.length;
          if (I && (O = R, R = I, I = O, X -= O), R > 0 && X > 0) {
            for (O = X % R || R, D = Q.substr(0, O); O < X; O += R) D += M + Q.substr(O, R);
            I > 0 && (D += M + Q.slice(O)), j && (D = "-" + D);
          }
          k = F ? D + (y.decimalSeparator || "") + ((I = +y.fractionGroupSize) ? F.replace(new RegExp("\\d{" + I + "}\\B", "g"), "$&" + (y.fractionGroupSeparator || "")) : F) : D;
        }
        return (y.prefix || "") + k + (y.suffix || "");
      }, i.toFraction = function(f) {
        var g, y, k, P, O, _, R, I, M, D, F, j, Q = this, X = Q.c;
        if (f != null && (R = new L(f), !R.isInteger() && (R.c || R.s !== 1) || R.lt(o))) throw Error(Oe + "Argument " + (R.isInteger() ? "out of range: " : "not an integer: ") + pe(R));
        if (!X) return new L(Q);
        for (g = new L(o), M = y = new L(o), k = I = new L(o), j = Ve(X), O = g.e = j.length - Q.e - 1, g.c[0] = Qi[(_ = O % H) < 0 ? H + _ : _], f = !f || R.comparedTo(g) > 0 ? O > 0 ? g : M : R, _ = N, N = 1 / 0, R = new L(j), I.c[0] = 0; D = e(R, g, 0, 1), P = y.plus(D.times(k)), P.comparedTo(f) != 1; ) y = k, k = P, M = I.plus(D.times(P = M)), I = P, g = R.minus(D.times(P = g)), R = P;
        return P = e(f.minus(y), k, 0, 1), I = I.plus(P.times(M)), y = y.plus(P.times(k)), I.s = M.s = Q.s, O = O * 2, F = e(M, k, O, a).minus(Q).abs().comparedTo(e(I, y, O, a).minus(Q).abs()) < 1 ? [M, k] : [I, y], N = _, F;
      }, i.toNumber = function() {
        return +pe(this);
      }, i.toPrecision = function(f, g) {
        return f != null && ae(f, 1, xe), z(this, f, g, 2);
      }, i.toString = function(f) {
        var g, y = this, k = y.s, P = y.e;
        return P === null ? k ? (g = "Infinity", k < 0 && (g = "-" + g)) : g = "NaN" : (f == null ? g = P <= m || P >= h ? On(Ve(y.c), P) : at(Ve(y.c), P, "0") : f === 10 && Z ? (y = Se(new L(y), s + P + 1, a), g = at(Ve(y.c), y.e, "0")) : (ae(f, 2, J.length, "Base"), g = r(at(Ve(y.c), P, "0"), 10, f, k, true)), k < 0 && y.c[0] && (g = "-" + g)), g;
      }, i.valueOf = i.toJSON = function() {
        return pe(this);
      }, i._isBigNumber = true, i[Symbol.toStringTag] = "BigNumber", i[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = i.valueOf, t != null && L.set(t), L;
    }
    __name(lu, "lu");
    function Be(t) {
      var e = t | 0;
      return t > 0 || t === e ? e : e - 1;
    }
    __name(Be, "Be");
    function Ve(t) {
      for (var e, r, n = 1, i = t.length, o = t[0] + ""; n < i; ) {
        for (e = t[n++] + "", r = H - e.length; r--; e = "0" + e) ;
        o += e;
      }
      for (i = o.length; o.charCodeAt(--i) === 48; ) ;
      return o.slice(0, i + 1 || 1);
    }
    __name(Ve, "Ve");
    function Tt(t, e) {
      var r, n, i = t.c, o = e.c, s = t.s, a = e.s, m = t.e, h = e.e;
      if (!s || !a) return null;
      if (r = i && !i[0], n = o && !o[0], r || n) return r ? n ? 0 : -a : s;
      if (s != a) return s;
      if (r = s < 0, n = m == h, !i || !o) return n ? 0 : !i ^ r ? 1 : -1;
      if (!n) return m > h ^ r ? 1 : -1;
      for (a = (m = i.length) < (h = o.length) ? m : h, s = 0; s < a; s++) if (i[s] != o[s]) return i[s] > o[s] ^ r ? 1 : -1;
      return m == h ? 0 : m > h ^ r ? 1 : -1;
    }
    __name(Tt, "Tt");
    function ae(t, e, r, n) {
      if (t < e || t > r || t !== qe(t)) throw Error(Oe + (n || "Argument") + (typeof t == "number" ? t < e || t > r ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(t));
    }
    __name(ae, "ae");
    function kn(t) {
      var e = t.c.length - 1;
      return Be(t.e / H) == e && t.c[e] % 2 != 0;
    }
    __name(kn, "kn");
    function On(t, e) {
      return (t.length > 1 ? t.charAt(0) + "." + t.slice(1) : t) + (e < 0 ? "e" : "e+") + e;
    }
    __name(On, "On");
    function at(t, e, r) {
      var n, i;
      if (e < 0) {
        for (i = r + "."; ++e; i += r) ;
        t = i + t;
      } else if (n = t.length, ++e > n) {
        for (i = r, e -= n; --e; i += r) ;
        t += i;
      } else e < n && (t = t.slice(0, e) + "." + t.slice(e));
      return t;
    }
    __name(at, "at");
    var bd = lu();
    var cu = bd;
    var xd = 24;
    var Or = 32;
    var Ed = /* @__PURE__ */ __name(() => typeof globalThis < "u" && globalThis.crypto && typeof globalThis.crypto.getRandomValues == "function" ? () => {
      let t = new Uint32Array(1);
      return globalThis.crypto.getRandomValues(t), t[0] / 4294967296;
    } : Math.random, "Ed");
    var Gi = Ed();
    var Ji = /* @__PURE__ */ __name((t = 4, e = Gi) => {
      let r = "";
      for (; r.length < t; ) r = r + Math.floor(e() * 36).toString(36);
      return r;
    }, "Ji");
    function Pd(t) {
      let e = new cu(0);
      for (let r of t.values()) e = e.multipliedBy(256).plus(r);
      return e;
    }
    __name(Pd, "Pd");
    var du = /* @__PURE__ */ __name((t = "") => {
      let e = new TextEncoder();
      return Pd(au(e.encode(t))).toString(36).slice(1);
    }, "du");
    var pu = Array.from({ length: 26 }, (t, e) => String.fromCharCode(e + 97));
    var Td = /* @__PURE__ */ __name((t) => pu[Math.floor(t() * pu.length)], "Td");
    var vd = /* @__PURE__ */ __name(({ globalObj: t = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : {}, random: e = Gi } = {}) => {
      let r = Object.keys(t).toString(), n = r.length ? r + Ji(Or, e) : Ji(Or, e);
      return du(n).substring(0, Or);
    }, "vd");
    var Sd = /* @__PURE__ */ __name((t) => () => t++, "Sd");
    var Ad = 476782367;
    var mu = /* @__PURE__ */ __name(({ random: t = Gi, counter: e = Sd(Math.floor(t() * Ad)), length: r = xd, fingerprint: n = vd({ random: t }) } = {}) => {
      if (r > Or) throw new Error(`Length must be between 2 and ${Or}. Received: ${r}`);
      return function() {
        let o = Td(t), s = Date.now().toString(36), a = e().toString(36), m = Ji(r, t), h = `${s + m + a + n}`;
        return `${o + du(h).substring(1, r)}`;
      };
    }, "mu");
    var Hi = Rd(mu);
    function Rd(t) {
      let e;
      return () => (e || (e = t()), e());
    }
    __name(Rd, "Rd");
    u();
    l();
    c();
    p();
    d();
    Kr();
    u();
    l();
    c();
    p();
    d();
    var fu = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
    var Cd = 128;
    var gt;
    var tr;
    function Id(t) {
      if (t < 0) throw new RangeError("Wrong ID size");
      try {
        !gt || gt.length < t ? (gt = w.allocUnsafe(t * Cd), dr.getRandomValues(gt), tr = 0) : tr + t > gt.length && (dr.getRandomValues(gt), tr = 0);
      } catch (e) {
        throw gt = void 0, e;
      }
      tr += t;
    }
    __name(Id, "Id");
    function zi(t = 21) {
      Id(t |= 0);
      let e = "";
      for (let r = tr - t; r < tr; r++) e += fu[gt[r] & 63];
      return e;
    }
    __name(zi, "zi");
    u();
    l();
    c();
    p();
    d();
    Kr();
    var hu = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
    var Nr = 32;
    var kd = 16;
    var yu = 10;
    var gu = 281474976710655;
    var vt;
    (function(t) {
      t.Base32IncorrectEncoding = "B32_ENC_INVALID", t.DecodeTimeInvalidCharacter = "DEC_TIME_CHAR", t.DecodeTimeValueMalformed = "DEC_TIME_MALFORMED", t.EncodeTimeNegative = "ENC_TIME_NEG", t.EncodeTimeSizeExceeded = "ENC_TIME_SIZE_EXCEED", t.EncodeTimeValueMalformed = "ENC_TIME_MALFORMED", t.PRNGDetectFailure = "PRNG_DETECT", t.ULIDInvalid = "ULID_INVALID", t.Unexpected = "UNEXPECTED", t.UUIDInvalid = "UUID_INVALID";
    })(vt || (vt = {}));
    var St = class extends Error {
      static {
        __name(this, "St");
      }
      constructor(e, r) {
        super(`${r} (${e})`), this.name = "ULIDError", this.code = e;
      }
    };
    function Od(t) {
      let e = Math.floor(t() * Nr);
      return e === Nr && (e = Nr - 1), hu.charAt(e);
    }
    __name(Od, "Od");
    function Nd(t) {
      let e = Dd(), r = e && (e.crypto || e.msCrypto) || (typeof $t < "u" ? $t : null);
      if (typeof r?.getRandomValues == "function") return () => {
        let n = new Uint8Array(1);
        return r.getRandomValues(n), n[0] / 255;
      };
      if (typeof r?.randomBytes == "function") return () => r.randomBytes(1).readUInt8() / 255;
      if ($t?.randomBytes) return () => $t.randomBytes(1).readUInt8() / 255;
      throw new St(vt.PRNGDetectFailure, "Failed to find a reliable PRNG");
    }
    __name(Nd, "Nd");
    function Dd() {
      return Ld() ? self : typeof window < "u" ? window : typeof globalThis < "u" || typeof globalThis < "u" ? globalThis : null;
    }
    __name(Dd, "Dd");
    function Md(t, e) {
      let r = "";
      for (; t > 0; t--) r = Od(e) + r;
      return r;
    }
    __name(Md, "Md");
    function _d(t, e = yu) {
      if (isNaN(t)) throw new St(vt.EncodeTimeValueMalformed, `Time must be a number: ${t}`);
      if (t > gu) throw new St(vt.EncodeTimeSizeExceeded, `Cannot encode a time larger than ${gu}: ${t}`);
      if (t < 0) throw new St(vt.EncodeTimeNegative, `Time must be positive: ${t}`);
      if (Number.isInteger(t) === false) throw new St(vt.EncodeTimeValueMalformed, `Time must be an integer: ${t}`);
      let r, n = "";
      for (let i = e; i > 0; i--) r = t % Nr, n = hu.charAt(r) + n, t = (t - r) / Nr;
      return n;
    }
    __name(_d, "_d");
    function Ld() {
      return typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope;
    }
    __name(Ld, "Ld");
    function wu(t, e) {
      let r = e || Nd(), n = !t || isNaN(t) ? Date.now() : t;
      return _d(n, yu) + Md(kd, r);
    }
    __name(wu, "wu");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Pe = [];
    for (let t = 0; t < 256; ++t) Pe.push((t + 256).toString(16).slice(1));
    function Nn(t, e = 0) {
      return (Pe[t[e + 0]] + Pe[t[e + 1]] + Pe[t[e + 2]] + Pe[t[e + 3]] + "-" + Pe[t[e + 4]] + Pe[t[e + 5]] + "-" + Pe[t[e + 6]] + Pe[t[e + 7]] + "-" + Pe[t[e + 8]] + Pe[t[e + 9]] + "-" + Pe[t[e + 10]] + Pe[t[e + 11]] + Pe[t[e + 12]] + Pe[t[e + 13]] + Pe[t[e + 14]] + Pe[t[e + 15]]).toLowerCase();
    }
    __name(Nn, "Nn");
    u();
    l();
    c();
    p();
    d();
    var Fd = new Uint8Array(16);
    function rr() {
      return crypto.getRandomValues(Fd);
    }
    __name(rr, "rr");
    u();
    l();
    c();
    p();
    d();
    function $d(t, e, r) {
      return !e && !t && crypto.randomUUID ? crypto.randomUUID() : Ud(t, e, r);
    }
    __name($d, "$d");
    function Ud(t, e, r) {
      t = t || {};
      let n = t.random ?? t.rng?.() ?? rr();
      if (n.length < 16) throw new Error("Random bytes length must be >= 16");
      if (n[6] = n[6] & 15 | 64, n[8] = n[8] & 63 | 128, e) {
        if (r = r || 0, r < 0 || r + 16 > e.length) throw new RangeError(`UUID byte range ${r}:${r + 15} is out of buffer bounds`);
        for (let i = 0; i < 16; ++i) e[r + i] = n[i];
        return e;
      }
      return Nn(n);
    }
    __name(Ud, "Ud");
    var Wi = $d;
    u();
    l();
    c();
    p();
    d();
    var Ki = {};
    function Vd(t, e, r) {
      let n;
      if (t) n = bu(t.random ?? t.rng?.() ?? rr(), t.msecs, t.seq, e, r);
      else {
        let i = Date.now(), o = rr();
        qd(Ki, i, o), n = bu(o, Ki.msecs, Ki.seq, e, r);
      }
      return e ?? Nn(n);
    }
    __name(Vd, "Vd");
    function qd(t, e, r) {
      return t.msecs ??= -1 / 0, t.seq ??= 0, e > t.msecs ? (t.seq = r[6] << 23 | r[7] << 16 | r[8] << 8 | r[9], t.msecs = e) : (t.seq = t.seq + 1 | 0, t.seq === 0 && t.msecs++), t;
    }
    __name(qd, "qd");
    function bu(t, e, r, n, i = 0) {
      if (t.length < 16) throw new Error("Random bytes length must be >= 16");
      if (!n) n = new Uint8Array(16), i = 0;
      else if (i < 0 || i + 16 > n.length) throw new RangeError(`UUID byte range ${i}:${i + 15} is out of buffer bounds`);
      return e ??= Date.now(), r ??= t[6] * 127 << 24 | t[7] << 16 | t[8] << 8 | t[9], n[i++] = e / 1099511627776 & 255, n[i++] = e / 4294967296 & 255, n[i++] = e / 16777216 & 255, n[i++] = e / 65536 & 255, n[i++] = e / 256 & 255, n[i++] = e & 255, n[i++] = 112 | r >>> 28 & 15, n[i++] = r >>> 20 & 255, n[i++] = 128 | r >>> 14 & 63, n[i++] = r >>> 6 & 255, n[i++] = r << 2 & 255 | t[10] & 3, n[i++] = t[11], n[i++] = t[12], n[i++] = t[13], n[i++] = t[14], n[i++] = t[15], n;
    }
    __name(bu, "bu");
    var Xi = Vd;
    var Dn = class {
      static {
        __name(this, "Dn");
      }
      #e = {};
      constructor() {
        this.register("uuid", new Yi()), this.register("cuid", new eo()), this.register("ulid", new to()), this.register("nanoid", new ro()), this.register("product", new no());
      }
      snapshot() {
        return Object.create(this.#e, { now: { value: new Zi() } });
      }
      register(e, r) {
        this.#e[e] = r;
      }
    };
    var Zi = class {
      static {
        __name(this, "Zi");
      }
      #e;
      generate() {
        return this.#e === void 0 && (this.#e = /* @__PURE__ */ new Date()), this.#e.toISOString();
      }
    };
    var Yi = class {
      static {
        __name(this, "Yi");
      }
      generate(e) {
        if (e === 4) return Wi();
        if (e === 7) return Xi();
        throw new Error("Invalid UUID generator arguments");
      }
    };
    var eo = class {
      static {
        __name(this, "eo");
      }
      generate(e) {
        if (e === 1) return Qa();
        if (e === 2) return Hi();
        throw new Error("Invalid CUID generator arguments");
      }
    };
    var to = class {
      static {
        __name(this, "to");
      }
      generate() {
        return wu();
      }
    };
    var ro = class {
      static {
        __name(this, "ro");
      }
      generate(e) {
        if (typeof e == "number") return zi(e);
        if (e === void 0) return zi();
        throw new Error("Invalid Nanoid generator arguments");
      }
    };
    var no = class {
      static {
        __name(this, "no");
      }
      generate(e, r) {
        if (e === void 0 || r === void 0) throw new Error("Invalid Product generator arguments");
        return Array.isArray(e) && Array.isArray(r) ? e.flatMap((n) => r.map((i) => [n, i])) : Array.isArray(e) ? e.map((n) => [n, r]) : Array.isArray(r) ? r.map((n) => [e, n]) : [[e, r]];
      }
    };
    u();
    l();
    c();
    p();
    d();
    function Dr(t, e) {
      return t == null ? t : typeof t == "string" ? Dr(JSON.parse(t), e) : Array.isArray(t) ? jd(t, e) : Bd(t, e);
    }
    __name(Dr, "Dr");
    function Bd(t, e) {
      if (e.pagination) {
        let { skip: r, take: n, cursor: i } = e.pagination;
        if (r !== null && r > 0 || n === 0 || i !== null && !er(t, i)) return null;
      }
      return Eu(t, e.nested);
    }
    __name(Bd, "Bd");
    function Eu(t, e) {
      for (let [r, n] of Object.entries(e)) t[r] = Dr(t[r], n);
      return t;
    }
    __name(Eu, "Eu");
    function jd(t, e) {
      if (e.distinct !== null) {
        let r = e.linkingFields !== null ? [...e.distinct, ...e.linkingFields] : e.distinct;
        t = Qd(t, r);
      }
      return e.pagination && (t = Jd(t, e.pagination, e.linkingFields)), e.reverse && t.reverse(), Object.keys(e.nested).length === 0 ? t : t.map((r) => Eu(r, e.nested));
    }
    __name(jd, "jd");
    function Qd(t, e) {
      let r = /* @__PURE__ */ new Set(), n = [];
      for (let i of t) {
        let o = At(i, e);
        r.has(o) || (r.add(o), n.push(i));
      }
      return n;
    }
    __name(Qd, "Qd");
    function Jd(t, e, r) {
      if (r === null) return xu(t, e);
      let n = /* @__PURE__ */ new Map();
      for (let o of t) {
        let s = At(o, r);
        n.has(s) || n.set(s, []), n.get(s).push(o);
      }
      let i = Array.from(n.entries());
      return i.sort(([o], [s]) => o < s ? -1 : o > s ? 1 : 0), i.flatMap(([, o]) => xu(o, e));
    }
    __name(Jd, "Jd");
    function xu(t, { cursor: e, skip: r, take: n }) {
      let i = e !== null ? t.findIndex((a) => er(a, e)) : 0;
      if (i === -1) return [];
      let o = i + (r ?? 0), s = n !== null ? o + n : t.length;
      return t.slice(o, s);
    }
    __name(xu, "xu");
    function At(t, e, r) {
      let n = e.map((i, o) => r?.[o] ? t[i] !== null ? r[o](t[i]) : null : t[i]);
      return JSON.stringify(n);
    }
    __name(At, "At");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function io(t) {
      return typeof t == "object" && t !== null && t.prisma__type === "param";
    }
    __name(io, "io");
    function oo(t) {
      return typeof t == "object" && t !== null && t.prisma__type === "generatorCall";
    }
    __name(oo, "oo");
    function uo(t, e, r, n) {
      let i = t.args.map((o) => _e(o, e, r));
      switch (t.type) {
        case "rawSql":
          return [zd(t.sql, i, t.argTypes)];
        case "templateSql":
          return (t.chunkable ? Kd(t.fragments, i, n) : [i]).map((s) => {
            let a = Gd(t.fragments, t.placeholderFormat, s, t.argTypes);
            if (n !== void 0 && a.args.length > n) throw new be("The query parameter limit supported by your database is exceeded.", "P2029");
            return a;
          });
        default:
          Y(t.type, "Invalid query type");
      }
    }
    __name(uo, "uo");
    function _e(t, e, r) {
      for (; Wd(t); ) if (io(t)) {
        let n = e[t.prisma__value.name];
        if (n === void 0) throw new Error(`Missing value for query variable ${t.prisma__value.name}`);
        t.prisma__value.type === "DateTime" && typeof n == "string" ? t = new Date(n) : t = n;
      } else if (oo(t)) {
        let { name: n, args: i } = t.prisma__value, o = r[n];
        if (!o) throw new Error(`Encountered an unknown generator '${n}'`);
        t = o.generate(...i.map((s) => _e(s, e, r)));
      } else Y(t, `Unexpected unevaluated value type: ${t}`);
      return Array.isArray(t) && (t = t.map((n) => _e(n, e, r))), t;
    }
    __name(_e, "_e");
    function Gd(t, e, r, n) {
      let i = "", o = { placeholderNumber: 1 }, s = [], a = [];
      for (let m of ao(t, r, n)) {
        if (i += Hd(m, e, o), m.type === "stringChunk") continue;
        let h = Array.from(Pu(m)), E = h.length;
        if (Pn(s, h), m.argType.arity === "tuple") {
          if (E % m.argType.elements.length !== 0) throw new Error(`Malformed query template. Expected the number of parameters to match the tuple arity, but got ${E} parameters for a tuple of arity ${m.argType.elements.length}.`);
          for (let N = 0; N < E / m.argType.elements.length; N++) a.push(...m.argType.elements);
        } else for (let N = 0; N < E; N++) a.push(m.argType);
      }
      return { sql: i, args: s, argTypes: a };
    }
    __name(Gd, "Gd");
    function Hd(t, e, r) {
      let n = t.type;
      switch (n) {
        case "parameter":
          return so(e, r.placeholderNumber++);
        case "stringChunk":
          return t.chunk;
        case "parameterTuple":
          return `(${t.value.length == 0 ? "NULL" : t.value.map(() => {
            let o = so(e, r.placeholderNumber++);
            return `${t.itemPrefix}${o}${t.itemSuffix}`;
          }).join(t.itemSeparator)})`;
        case "parameterTupleList":
          return t.value.map((i) => {
            let o = i.map(() => so(e, r.placeholderNumber++)).join(t.itemSeparator);
            return `${t.itemPrefix}${o}${t.itemSuffix}`;
          }).join(t.groupSeparator);
        default:
          Y(n, "Invalid fragment type");
      }
    }
    __name(Hd, "Hd");
    function so(t, e) {
      return t.hasNumbering ? `${t.prefix}${e}` : t.prefix;
    }
    __name(so, "so");
    function zd(t, e, r) {
      return { sql: t, args: e, argTypes: r };
    }
    __name(zd, "zd");
    function Wd(t) {
      return io(t) || oo(t);
    }
    __name(Wd, "Wd");
    function* ao(t, e, r) {
      let n = 0;
      for (let i of t) switch (i.type) {
        case "parameter": {
          if (n >= e.length) throw new Error(`Malformed query template. Fragments attempt to read over ${e.length} parameters.`);
          yield { ...i, value: e[n], argType: r?.[n] }, n++;
          break;
        }
        case "stringChunk": {
          yield i;
          break;
        }
        case "parameterTuple": {
          if (n >= e.length) throw new Error(`Malformed query template. Fragments attempt to read over ${e.length} parameters.`);
          let o = e[n];
          yield { ...i, value: Array.isArray(o) ? o : [o], argType: r?.[n] }, n++;
          break;
        }
        case "parameterTupleList": {
          if (n >= e.length) throw new Error(`Malformed query template. Fragments attempt to read over ${e.length} parameters.`);
          let o = e[n];
          if (!Array.isArray(o)) throw new Error("Malformed query template. Tuple list expected.");
          if (o.length === 0) throw new Error("Malformed query template. Tuple list cannot be empty.");
          for (let s of o) if (!Array.isArray(s)) throw new Error("Malformed query template. Tuple expected.");
          yield { ...i, value: o, argType: r?.[n] }, n++;
          break;
        }
      }
    }
    __name(ao, "ao");
    function* Pu(t) {
      switch (t.type) {
        case "parameter":
          yield t.value;
          break;
        case "stringChunk":
          break;
        case "parameterTuple":
          yield* t.value;
          break;
        case "parameterTupleList":
          for (let e of t.value) yield* e;
          break;
      }
    }
    __name(Pu, "Pu");
    function Kd(t, e, r) {
      let n = 0, i = 0;
      for (let s of ao(t, e, void 0)) {
        let a = 0;
        for (let m of Pu(s)) a++;
        i = Math.max(i, a), n += a;
      }
      let o = [[]];
      for (let s of ao(t, e, void 0)) switch (s.type) {
        case "parameter": {
          for (let a of o) a.push(s.value);
          break;
        }
        case "stringChunk":
          break;
        case "parameterTuple": {
          let a = s.value.length, m = [];
          if (r && o.length === 1 && a === i && n > r && n - a < r) {
            let h = r - (n - a);
            m = Xd(s.value, h);
          } else m = [s.value];
          o = o.flatMap((h) => m.map((E) => [...h, E]));
          break;
        }
        case "parameterTupleList": {
          let a = s.value.reduce((N, $) => N + $.length, 0), m = [], h = [], E = 0;
          for (let N of s.value) r && o.length === 1 && a === i && h.length > 0 && n - a + E + N.length > r && (m.push(h), h = [], E = 0), h.push(N), E += N.length;
          h.length > 0 && m.push(h), o = o.flatMap((N) => m.map(($) => [...N, $]));
          break;
        }
      }
      return o;
    }
    __name(Kd, "Kd");
    function Xd(t, e) {
      let r = [];
      for (let n = 0; n < t.length; n += e) r.push(t.slice(n, n + e));
      return r;
    }
    __name(Xd, "Xd");
    u();
    l();
    c();
    p();
    d();
    function Tu(t) {
      return t.rows.map((e) => e.reduce((r, n, i) => (r[t.columnNames[i]] = n, r), {}));
    }
    __name(Tu, "Tu");
    function vu(t) {
      return { columns: t.columnNames, types: t.columnTypes.map((e) => Zd(e)), rows: t.rows.map((e) => e.map((r, n) => Mr(r, t.columnTypes[n]))) };
    }
    __name(vu, "vu");
    function Mr(t, e) {
      if (t === null) return null;
      switch (e) {
        case G.Int32:
          switch (typeof t) {
            case "number":
              return Math.trunc(t);
            case "string":
              return Math.trunc(Number(t));
            default:
              throw new Error(`Cannot serialize value of type ${typeof t} as Int32`);
          }
        case G.Int32Array:
          if (!Array.isArray(t)) throw new Error(`Cannot serialize value of type ${typeof t} as Int32Array`);
          return t.map((r) => Mr(r, G.Int32));
        case G.Int64:
          switch (typeof t) {
            case "number":
              return BigInt(Math.trunc(t));
            case "string":
              return t;
            default:
              throw new Error(`Cannot serialize value of type ${typeof t} as Int64`);
          }
        case G.Int64Array:
          if (!Array.isArray(t)) throw new Error(`Cannot serialize value of type ${typeof t} as Int64Array`);
          return t.map((r) => Mr(r, G.Int64));
        case G.Json:
          switch (typeof t) {
            case "string":
              return JSON.parse(t);
            default:
              throw new Error(`Cannot serialize value of type ${typeof t} as Json`);
          }
        case G.JsonArray:
          if (!Array.isArray(t)) throw new Error(`Cannot serialize value of type ${typeof t} as JsonArray`);
          return t.map((r) => Mr(r, G.Json));
        case G.Boolean:
          switch (typeof t) {
            case "boolean":
              return t;
            case "string":
              return t === "true" || t === "1";
            case "number":
              return t === 1;
            default:
              throw new Error(`Cannot serialize value of type ${typeof t} as Boolean`);
          }
        case G.BooleanArray:
          if (!Array.isArray(t)) throw new Error(`Cannot serialize value of type ${typeof t} as BooleanArray`);
          return t.map((r) => Mr(r, G.Boolean));
        default:
          return t;
      }
    }
    __name(Mr, "Mr");
    function Zd(t) {
      switch (t) {
        case G.Int32:
          return "int";
        case G.Int64:
          return "bigint";
        case G.Float:
          return "float";
        case G.Double:
          return "double";
        case G.Text:
          return "string";
        case G.Enum:
          return "enum";
        case G.Bytes:
          return "bytes";
        case G.Boolean:
          return "bool";
        case G.Character:
          return "char";
        case G.Numeric:
          return "decimal";
        case G.Json:
          return "json";
        case G.Uuid:
          return "uuid";
        case G.DateTime:
          return "datetime";
        case G.Date:
          return "date";
        case G.Time:
          return "time";
        case G.Int32Array:
          return "int-array";
        case G.Int64Array:
          return "bigint-array";
        case G.FloatArray:
          return "float-array";
        case G.DoubleArray:
          return "double-array";
        case G.TextArray:
          return "string-array";
        case G.EnumArray:
          return "string-array";
        case G.BytesArray:
          return "bytes-array";
        case G.BooleanArray:
          return "bool-array";
        case G.CharacterArray:
          return "char-array";
        case G.NumericArray:
          return "decimal-array";
        case G.JsonArray:
          return "json-array";
        case G.UuidArray:
          return "uuid-array";
        case G.DateTimeArray:
          return "datetime-array";
        case G.DateArray:
          return "date-array";
        case G.TimeArray:
          return "time-array";
        case G.UnknownNumber:
          return "unknown";
        case G.Set:
          return "string";
        default:
          Y(t, `Unexpected column type: ${t}`);
      }
    }
    __name(Zd, "Zd");
    u();
    l();
    c();
    p();
    d();
    function lo(t, e, r) {
      if (!e.every((n) => Mn(t, n))) {
        let n = Yd(t, r), i = em(r);
        throw new be(n, i, r.context);
      }
    }
    __name(lo, "lo");
    function Mn(t, e) {
      switch (e.type) {
        case "rowCountEq":
          return Array.isArray(t) ? t.length === e.args : t === null ? e.args === 0 : e.args === 1;
        case "rowCountNeq":
          return Array.isArray(t) ? t.length !== e.args : t === null ? e.args !== 0 : e.args !== 1;
        case "affectedRowCountEq":
          return t === e.args;
        case "never":
          return false;
        default:
          Y(e, `Unknown rule type: ${e.type}`);
      }
    }
    __name(Mn, "Mn");
    function Yd(t, e) {
      switch (e.errorIdentifier) {
        case "RELATION_VIOLATION":
          return `The change you are trying to make would violate the required relation '${e.context.relation}' between the \`${e.context.modelA}\` and \`${e.context.modelB}\` models.`;
        case "MISSING_RECORD":
          return `An operation failed because it depends on one or more records that were required but not found. No record was found for ${e.context.operation}.`;
        case "MISSING_RELATED_RECORD": {
          let r = e.context.neededFor ? ` (needed to ${e.context.neededFor})` : "";
          return `An operation failed because it depends on one or more records that were required but not found. No '${e.context.model}' record${r} was found for ${e.context.operation} on ${e.context.relationType} relation '${e.context.relation}'.`;
        }
        case "INCOMPLETE_CONNECT_INPUT":
          return `An operation failed because it depends on one or more records that were required but not found. Expected ${e.context.expectedRows} records to be connected, found only ${Array.isArray(t) ? t.length : t}.`;
        case "INCOMPLETE_CONNECT_OUTPUT":
          return `The required connected records were not found. Expected ${e.context.expectedRows} records to be connected after connect operation on ${e.context.relationType} relation '${e.context.relation}', found ${Array.isArray(t) ? t.length : t}.`;
        case "RECORDS_NOT_CONNECTED":
          return `The records for relation \`${e.context.relation}\` between the \`${e.context.parent}\` and \`${e.context.child}\` models are not connected.`;
        default:
          Y(e, `Unknown error identifier: ${e}`);
      }
    }
    __name(Yd, "Yd");
    function em(t) {
      switch (t.errorIdentifier) {
        case "RELATION_VIOLATION":
          return "P2014";
        case "RECORDS_NOT_CONNECTED":
          return "P2017";
        case "INCOMPLETE_CONNECT_OUTPUT":
          return "P2018";
        case "MISSING_RECORD":
        case "MISSING_RELATED_RECORD":
        case "INCOMPLETE_CONNECT_INPUT":
          return "P2025";
        default:
          Y(t, `Unknown error identifier: ${t}`);
      }
    }
    __name(em, "em");
    var tm = ye("prisma:client:queryInterpreter");
    var Fr = class t {
      static {
        __name(this, "t");
      }
      #e;
      #t = new Dn();
      #r;
      #i;
      #o;
      #s;
      #a;
      constructor({ onQuery: e, tracingHelper: r, serializer: n, rawSerializer: i, provider: o, connectionInfo: s }) {
        this.#e = e, this.#r = r, this.#i = n, this.#o = i ?? n, this.#s = o, this.#a = s;
      }
      static forSql(e) {
        return new t({ onQuery: e.onQuery, tracingHelper: e.tracingHelper, serializer: Tu, rawSerializer: vu, provider: e.provider, connectionInfo: e.connectionInfo });
      }
      async run(e, r) {
        let n = this.#t.snapshot(), i = { ...r, generators: n }, o = nm(e, (a) => this.interpretNode(a, i))?.catch((a) => mt(a));
        if (o) try {
          return this.#n(await o, i.scope, n).value;
        } catch (a) {
          mt(a);
        }
        let { value: s } = await this.interpretNode(e, i).catch((a) => mt(a));
        return s;
      }
      async interpretNode(e, r) {
        switch (e.type) {
          case "value":
            return { value: _e(e.args, r.scope, r.generators), lastInsertId: e.lastInsertId };
          case "seq": {
            let n;
            for (let i of e.args) n = await this.interpretNode(i, r);
            return n ?? { value: void 0 };
          }
          case "let": {
            let n = Object.create(r.scope);
            for (let i of e.args.bindings) {
              let { value: o } = await this.interpretNode(i.expr, { ...r, scope: n });
              n[i.name] = o;
            }
            return this.interpretNode(e.args.expr, { ...r, scope: n });
          }
          case "concat": {
            let n = await Promise.all(e.args.map((i) => this.interpretNode(i, r).then((o) => o.value)));
            return { value: n.length > 0 ? n.reduce((i, o) => i.concat(nr(o)), []) : [] };
          }
          case "sum": {
            let n = await Promise.all(e.args.map((i) => this.interpretNode(i, r).then((o) => o.value)));
            return { value: n.length > 0 ? n.reduce((i, o) => je(i) + je(o)) : 0 };
          }
          case "execute": {
            let n = uo(e.args, r.scope, r.generators, this.#p());
            return this.#l(n.length, r, async (i) => {
              let o = 0;
              for (let s of n) {
                let a = Cu(s, i.sqlCommenter);
                o += await this.#d(a, i.queryable, () => i.queryable.executeRaw(_n(a)).catch((m) => e.args.type === "rawSql" ? Ni(m) : mt(m)));
              }
              return { value: o };
            });
          }
          case "query": {
            let n = uo(e.args, r.scope, r.generators, this.#p());
            return this.#l(n.length, r, async (i) => {
              let o;
              for (let s of n) {
                let a = Cu(s, i.sqlCommenter), m = await this.#d(a, i.queryable, () => i.queryable.queryRaw(_n(a)).catch((h) => e.args.type === "rawSql" ? Ni(h) : mt(h)));
                o === void 0 ? o = m : (Pn(o.rows, m.rows), o.lastInsertId = m.lastInsertId);
              }
              return { value: e.args.type === "rawSql" ? this.#o(o) : this.#i(o), lastInsertId: o?.lastInsertId };
            });
          }
          case "reverse": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args, r);
            return { value: Array.isArray(n) ? n.reverse() : n, lastInsertId: i };
          }
          case "unique": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args, r);
            if (!Array.isArray(n)) return { value: n, lastInsertId: i };
            if (n.length > 1) throw new Error(`Expected zero or one element, got ${n.length}`);
            return { value: n[0] ?? null, lastInsertId: i };
          }
          case "required": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args, r);
            if (co(n)) throw new Error("Required value is empty");
            return { value: n, lastInsertId: i };
          }
          case "mapField": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args.records, r);
            return { value: po(n, e.args.field), lastInsertId: i };
          }
          case "join": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args.parent, r);
            if (n === null) return { value: null, lastInsertId: i };
            let o = await Promise.all(e.args.children.map(async (s) => ({ joinExpr: s, childRecords: (await this.interpretNode(s.child, r)).value })));
            return { value: Su(n, o, e.args.canAssumeStrictEquality), lastInsertId: i };
          }
          case "transaction":
            return this.#u(r, (n) => this.interpretNode(e.args, n));
          case "dataMap": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args.expr, r);
            return { value: Mi(n, e.args.structure, e.args.enums), lastInsertId: i };
          }
          case "validate": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args.expr, r);
            return lo(n, e.args.rules, e.args), { value: n, lastInsertId: i };
          }
          case "if": {
            let { value: n } = await this.interpretNode(e.args.value, r);
            return Mn(n, e.args.rule) ? await this.interpretNode(e.args.then, r) : await this.interpretNode(e.args.else, r);
          }
          case "diff": {
            let { value: n } = await this.interpretNode(e.args.from, r), { value: i } = await this.interpretNode(e.args.to, r), o = /* @__PURE__ */ __name((a) => a !== null ? At(Rt(a), e.args.fields) : null, "o"), s = new Set(nr(i).map(o));
            return { value: nr(n).filter((a) => !s.has(o(a))) };
          }
          case "process": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args.expr, r), o = _n(e.args.operations);
            return mo(o, r.scope, r.generators), { value: Dr(n, o), lastInsertId: i };
          }
          case "initializeRecord": {
            let { lastInsertId: n } = await this.interpretNode(e.args.expr, r), i = {};
            for (let [o, s] of Object.entries(e.args.fields)) i[o] = Au(s, n, r.scope, r.generators);
            return { value: i, lastInsertId: n };
          }
          case "mapRecord": {
            let { value: n, lastInsertId: i } = await this.interpretNode(e.args.expr, r), o = n === null ? {} : Rt(n);
            for (let [s, a] of Object.entries(e.args.fields)) o[s] = Ru(a, o[s], r.scope, r.generators);
            return { value: o, lastInsertId: i };
          }
          default:
            return this.#n(e, r.scope, r.generators);
        }
      }
      #n(e, r, n) {
        switch (e.type) {
          case "value":
            return { value: _e(e.args, r, n), lastInsertId: e.lastInsertId };
          case "seq": {
            let i;
            for (let o of e.args) i = this.#n(o, r, n);
            return i ?? { value: void 0 };
          }
          case "get":
            return { value: r[e.args.name] };
          case "let": {
            let i = Object.create(r);
            for (let o of e.args.bindings) {
              let { value: s } = this.#n(o.expr, i, n);
              i[o.name] = s;
            }
            return this.#n(e.args.expr, i, n);
          }
          case "getFirstNonEmpty": {
            for (let i of e.args.names) {
              let o = r[i];
              if (!co(o)) return { value: o };
            }
            return { value: [] };
          }
          case "concat": {
            let i = e.args.map((o) => this.#n(o, r, n).value);
            return { value: i.length > 0 ? i.reduce((o, s) => o.concat(nr(s)), []) : [] };
          }
          case "sum": {
            let i = e.args.map((o) => this.#n(o, r, n).value);
            return { value: i.length > 0 ? i.reduce((o, s) => je(o) + je(s)) : 0 };
          }
          case "reverse": {
            let { value: i, lastInsertId: o } = this.#n(e.args, r, n);
            return { value: Array.isArray(i) ? i.reverse() : i, lastInsertId: o };
          }
          case "unique": {
            let { value: i, lastInsertId: o } = this.#n(e.args, r, n);
            if (!Array.isArray(i)) return { value: i, lastInsertId: o };
            if (i.length > 1) throw new Error(`Expected zero or one element, got ${i.length}`);
            return { value: i[0] ?? null, lastInsertId: o };
          }
          case "required": {
            let { value: i, lastInsertId: o } = this.#n(e.args, r, n);
            if (co(i)) throw new Error("Required value is empty");
            return { value: i, lastInsertId: o };
          }
          case "mapField": {
            let { value: i, lastInsertId: o } = this.#n(e.args.records, r, n);
            return { value: po(i, e.args.field), lastInsertId: o };
          }
          case "join": {
            let { value: i, lastInsertId: o } = this.#n(e.args.parent, r, n);
            if (i === null) return { value: null, lastInsertId: o };
            let s = e.args.children.map((a) => ({ joinExpr: a, childRecords: this.#n(a.child, r, n).value }));
            return { value: Su(i, s, e.args.canAssumeStrictEquality), lastInsertId: o };
          }
          case "dataMap": {
            let { value: i, lastInsertId: o } = this.#n(e.args.expr, r, n);
            return { value: Mi(i, e.args.structure, e.args.enums), lastInsertId: o };
          }
          case "validate": {
            let { value: i, lastInsertId: o } = this.#n(e.args.expr, r, n);
            return lo(i, e.args.rules, e.args), { value: i, lastInsertId: o };
          }
          case "if": {
            let { value: i } = this.#n(e.args.value, r, n);
            return Mn(i, e.args.rule) ? this.#n(e.args.then, r, n) : this.#n(e.args.else, r, n);
          }
          case "unit":
            return { value: void 0 };
          case "diff": {
            let { value: i } = this.#n(e.args.from, r, n), { value: o } = this.#n(e.args.to, r, n), s = /* @__PURE__ */ __name((m) => m !== null ? At(Rt(m), e.args.fields) : null, "s"), a = new Set(nr(o).map(s));
            return { value: nr(i).filter((m) => !a.has(s(m))) };
          }
          case "process": {
            let { value: i, lastInsertId: o } = this.#n(e.args.expr, r, n), s = _n(e.args.operations);
            return mo(s, r, n), { value: Dr(i, s), lastInsertId: o };
          }
          case "initializeRecord": {
            let { lastInsertId: i } = this.#n(e.args.expr, r, n), o = {};
            for (let [s, a] of Object.entries(e.args.fields)) o[s] = Au(a, i, r, n);
            return { value: o, lastInsertId: i };
          }
          case "mapRecord": {
            let { value: i, lastInsertId: o } = this.#n(e.args.expr, r, n), s = i === null ? {} : Rt(i);
            for (let [a, m] of Object.entries(e.args.fields)) s[a] = Ru(m, s[a], r, n);
            return { value: s, lastInsertId: o };
          }
          default:
            Y(e, `Unexpected node type: ${e.type}`);
        }
      }
      #l(e, r, n) {
        return e <= 1 ? n(r) : this.#u(r, n);
      }
      async #u(e, r) {
        if (!e.transactionManager.enabled) return r(e);
        let n = e.transactionManager.manager, i = await n.startInternalTransaction(), o = await n.getTransaction(i, "query");
        try {
          let s = await r({ ...e, queryable: o, transactionManager: { enabled: false } });
          return await n.commitTransaction(i.id), s;
        } catch (s) {
          try {
            await n.rollbackTransaction(i.id);
          } catch (a) {
            tm("failed to roll back an internal transaction", a);
          }
          throw s;
        }
      }
      #p() {
        return this.#a?.maxBindValues !== void 0 ? this.#a.maxBindValues : this.#c();
      }
      #c() {
        if (this.#s !== void 0) switch (this.#s) {
          case "cockroachdb":
          case "postgres":
          case "postgresql":
          case "prisma+postgres":
            return 32766;
          case "mysql":
            return 65535;
          case "sqlite":
            return 999;
          case "sqlserver":
            return 2098;
          case "mongodb":
            return;
          default:
            Y(this.#s, `Unexpected provider: ${this.#s}`);
        }
      }
      #d(e, r, n) {
        return Sn({ query: e, execute: n, provider: this.#s ?? r.provider, tracingHelper: this.#r, onQuery: this.#e });
      }
    };
    function co(t) {
      return Array.isArray(t) ? t.length === 0 : t == null;
    }
    __name(co, "co");
    function nr(t) {
      return Array.isArray(t) ? t : [t];
    }
    __name(nr, "nr");
    function je(t) {
      if (typeof t == "number") return t;
      if (typeof t == "string") return Number(t);
      throw new Error(`Expected number, got ${typeof t}`);
    }
    __name(je, "je");
    function Rt(t) {
      if (typeof t == "object" && t !== null) return t;
      throw new Error(`Expected object, got ${typeof t}`);
    }
    __name(Rt, "Rt");
    function po(t, e) {
      return Array.isArray(t) ? t.map((r) => po(r, e)) : typeof t == "object" && t !== null ? t[e] ?? null : t;
    }
    __name(po, "po");
    function Su(t, e, r) {
      for (let { joinExpr: n, childRecords: i } of e) {
        let o = n.on.map(([E]) => E), s = n.on.map(([, E]) => E), a = {}, m = Array.isArray(t) ? t : [t];
        for (let E of m) {
          let N = Rt(E), $ = At(N, o);
          a[$] || (a[$] = []), a[$].push(N), n.isRelationUnique ? N[n.parentField] = null : N[n.parentField] = [];
        }
        let h = r ? void 0 : rm(m, o);
        for (let E of Array.isArray(i) ? i : [i]) {
          if (E === null) continue;
          let N = At(Rt(E), s, h);
          for (let $ of a[N] ?? []) n.isRelationUnique ? $[n.parentField] = E : $[n.parentField].push(E);
        }
      }
      return t;
    }
    __name(Su, "Su");
    function rm(t, e) {
      function r(o) {
        switch (o) {
          case "number":
            return Number;
          case "string":
            return String;
          case "boolean":
            return Boolean;
          case "bigint":
            return BigInt;
          default:
            return;
        }
      }
      __name(r, "r");
      let n = Array.from({ length: e.length }), i = 0;
      for (let o of t) {
        let s = Rt(o);
        for (let [a, m] of e.entries()) if (s[m] !== null && n[a] === void 0) {
          let h = r(typeof s[m]);
          h !== void 0 && (n[a] = h), i++;
        }
        if (i === e.length) break;
      }
      return n;
    }
    __name(rm, "rm");
    function Au(t, e, r, n) {
      switch (t.type) {
        case "value":
          return _e(t.value, r, n);
        case "lastInsertId":
          return e;
        default:
          Y(t, `Unexpected field initializer type: ${t.type}`);
      }
    }
    __name(Au, "Au");
    function Ru(t, e, r, n) {
      switch (t.type) {
        case "set":
          return _e(t.value, r, n);
        case "add":
          return je(e) + je(_e(t.value, r, n));
        case "subtract":
          return je(e) - je(_e(t.value, r, n));
        case "multiply":
          return je(e) * je(_e(t.value, r, n));
        case "divide": {
          let i = je(e), o = je(_e(t.value, r, n));
          return o === 0 ? null : i / o;
        }
        default:
          Y(t, `Unexpected field operation type: ${t.type}`);
      }
    }
    __name(Ru, "Ru");
    function nm(t, e) {
      let r = Lr(t);
      if (r) return e(r).then((n) => {
        let i = { type: "value", args: n.value, lastInsertId: n.lastInsertId }, o = _r(t, r, i);
        if (!o) throw new Error("Could not substitute the evaluated impure node into the query plan");
        return o;
      });
    }
    __name(nm, "nm");
    function _r(t, e, r) {
      if (t === e) return r;
      switch (t.type) {
        case "seq":
        case "sum":
        case "concat": {
          for (let n = 0; n < t.args.length; n++) {
            let i = _r(t.args[n], e, r);
            if (i) return { ...t, args: t.args.map((o, s) => s === n ? i : o) };
          }
          return;
        }
        case "dataMap":
        case "validate":
        case "initializeRecord":
        case "mapRecord":
        case "process": {
          let n = _r(t.args.expr, e, r);
          return n && { ...t, args: { ...t.args, expr: n } };
        }
        case "mapField": {
          let n = _r(t.args.records, e, r);
          return n && { ...t, args: { ...t.args, records: n } };
        }
        case "reverse":
        case "unique":
        case "required": {
          let n = _r(t.args, e, r);
          return n && { ...t, args: n };
        }
        default:
          return;
      }
    }
    __name(_r, "_r");
    function Lr(t) {
      switch (t.type) {
        case "query":
        case "execute":
          return t;
        case "seq":
        case "sum":
        case "concat": {
          let e;
          for (let r of t.args) {
            let n = Lr(r);
            if (n === null) return null;
            if (n) {
              if (e) return null;
              e = n;
            }
          }
          return e;
        }
        case "dataMap":
        case "validate":
        case "initializeRecord":
        case "mapRecord":
        case "process":
          return Lr(t.args.expr);
        case "mapField":
          return Lr(t.args.records);
        case "reverse":
        case "unique":
        case "required":
          return Lr(t.args);
        case "let":
        case "join":
        case "diff":
        case "if":
        case "transaction":
          return null;
        case "value":
        case "get":
        case "getFirstNonEmpty":
        case "unit":
          return;
        default:
          Y(t, `Unexpected node type: ${t.type}`);
      }
    }
    __name(Lr, "Lr");
    function Cu(t, e) {
      if (!e || e.plugins.length === 0) return t;
      let r = Ua(e.plugins, { query: e.queryInfo, sql: t.sql });
      return r ? { ...t, sql: Va(t.sql, r) } : t;
    }
    __name(Cu, "Cu");
    function mo(t, e, r) {
      let n = t.pagination?.cursor;
      if (n) for (let [i, o] of Object.entries(n)) n[i] = _e(o, e, r);
      for (let i of Object.values(t.nested)) mo(i, e, r);
    }
    __name(mo, "mo");
    function _n(t) {
      return Ue(t);
    }
    __name(_n, "_n");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Iu(t) {
      return new fo(t).deserialize();
    }
    __name(Iu, "Iu");
    function im(t) {
      return w.from(t, "base64url");
    }
    __name(im, "im");
    var fo = class {
      static {
        __name(this, "fo");
      }
      #e;
      #t;
      #r = 0;
      constructor(e) {
        this.#e = e;
        let r = im(e.graph);
        this.#t = new DataView(r.buffer, r.byteOffset, r.byteLength);
      }
      deserialize() {
        let { inputNodeCount: e, outputNodeCount: r, rootCount: n } = this.#n(), i = this.#l(e), o = this.#u(r), s = this.#p(n);
        return { strings: this.#e.strings, inputNodes: i, outputNodes: o, roots: s };
      }
      #i() {
        let e = 0, r = 0, n;
        do
          n = this.#t.getUint8(this.#r++), e |= (n & 127) << r, r += 7;
        while (n >= 128);
        return e;
      }
      #o() {
        let e = this.#i();
        return e === 0 ? void 0 : e - 1;
      }
      #s() {
        let e = this.#t.getUint8(this.#r);
        return this.#r += 1, e;
      }
      #a() {
        let e = this.#t.getUint16(this.#r, true);
        return this.#r += 2, e;
      }
      #n() {
        let e = this.#i(), r = this.#i(), n = this.#i();
        return { inputNodeCount: e, outputNodeCount: r, rootCount: n };
      }
      #l(e) {
        let r = [];
        for (let n = 0; n < e; n++) {
          let i = this.#i(), o = {};
          for (let s = 0; s < i; s++) {
            let a = this.#i(), m = this.#a(), h = this.#o(), E = this.#o(), $ = { flags: this.#s() };
            m !== 0 && ($.scalarMask = m), h !== void 0 && ($.childNodeId = h), E !== void 0 && ($.enumNameIndex = E), o[a] = $;
          }
          r.push({ edges: o });
        }
        return r;
      }
      #u(e) {
        let r = [];
        for (let n = 0; n < e; n++) {
          let i = this.#i(), o = {};
          for (let s = 0; s < i; s++) {
            let a = this.#i(), m = this.#o(), h = this.#o(), E = {};
            m !== void 0 && (E.argsNodeId = m), h !== void 0 && (E.outputNodeId = h), o[a] = E;
          }
          r.push({ edges: o });
        }
        return r;
      }
      #p(e) {
        let r = {};
        for (let n = 0; n < e; n++) {
          let i = this.#i(), o = this.#o(), s = this.#o(), a = this.#e.strings[i], m = {};
          o !== void 0 && (m.argsNodeId = o), s !== void 0 && (m.outputNodeId = s), r[a] = m;
        }
        return r;
      }
    };
    var $r = class t {
      static {
        __name(this, "t");
      }
      #e;
      #t;
      #r;
      constructor(e, r) {
        this.#e = e, this.#r = r, this.#t = /* @__PURE__ */ new Map();
        for (let n = 0; n < e.strings.length; n++) this.#t.set(e.strings[n], n);
      }
      static deserialize(e, r) {
        let n = Iu(e);
        return new t(n, r);
      }
      static fromData(e, r) {
        return new t(e, r);
      }
      root(e) {
        let r = this.#e.roots[e];
        if (r) return { argsNodeId: r.argsNodeId, outputNodeId: r.outputNodeId };
      }
      inputNode(e) {
        if (!(e === void 0 || e < 0 || e >= this.#e.inputNodes.length)) return { id: e };
      }
      outputNode(e) {
        if (!(e === void 0 || e < 0 || e >= this.#e.outputNodes.length)) return { id: e };
      }
      inputEdge(e, r) {
        if (!e) return;
        let n = this.#e.inputNodes[e.id];
        if (!n) return;
        let i = this.#t.get(r);
        if (i === void 0) return;
        let o = n.edges[i];
        if (o) return { flags: o.flags, childNodeId: o.childNodeId, scalarMask: o.scalarMask ?? 0, enumNameIndex: o.enumNameIndex };
      }
      outputEdge(e, r) {
        if (!e) return;
        let n = this.#e.outputNodes[e.id];
        if (!n) return;
        let i = this.#t.get(r);
        if (i === void 0) return;
        let o = n.edges[i];
        if (o) return { argsNodeId: o.argsNodeId, outputNodeId: o.outputNodeId };
      }
      enumValues(e) {
        if (e?.enumNameIndex === void 0) return;
        let r = this.#e.strings[e.enumNameIndex];
        if (r) return this.#r(r);
      }
      getString(e) {
        return this.#e.strings[e];
      }
    };
    var tt = { ParamScalar: 1, ParamEnum: 2, ParamListScalar: 4, ParamListEnum: 8, ListObject: 16, Object: 32 };
    var Te = { String: 1, Int: 2, BigInt: 4, Float: 8, Decimal: 16, Boolean: 32, DateTime: 64, Json: 128, Bytes: 256 };
    function rt(t, e) {
      return (t.flags & e) !== 0;
    }
    __name(rt, "rt");
    function ht(t) {
      return t.scalarMask;
    }
    __name(ht, "ht");
    u();
    l();
    c();
    p();
    d();
    var om = /* @__PURE__ */ new Set(["DateTime", "Decimal", "BigInt", "Bytes", "Json", "Raw"]);
    function Ln(t) {
      if (t == null) return { kind: "null" };
      if (typeof t == "string") return { kind: "primitive", value: t };
      if (typeof t == "number") return { kind: "primitive", value: t };
      if (typeof t == "boolean") return { kind: "primitive", value: t };
      if (Array.isArray(t)) return { kind: "array", items: t };
      if (typeof t == "object") {
        let e = t;
        if ("$type" in e && typeof e.$type == "string") {
          let r = e.$type;
          return om.has(r) ? { kind: "taggedScalar", tag: r, value: e.value } : { kind: "structural", value: e.value };
        }
        return { kind: "object", entries: e };
      }
      return { kind: "structural", value: t };
    }
    __name(Ln, "Ln");
    function ku(t) {
      return typeof t == "object" && t !== null && !Array.isArray(t) && !("$type" in t);
    }
    __name(ku, "ku");
    function Ou(t) {
      return typeof t == "object" && t !== null && "$type" in t && typeof t.$type == "string";
    }
    __name(Ou, "Ou");
    function go(t, e) {
      let r = new Fn(e), n = t.modelName ? `${t.modelName}.${t.action}` : t.action, i = e.root(n);
      return { parameterizedQuery: { ...t, query: r.parameterizeFieldSelection(t.query, i?.argsNodeId, i?.outputNodeId) }, placeholderValues: r.getPlaceholderValues() };
    }
    __name(go, "go");
    function ho(t, e) {
      let r = new Fn(e), n = [];
      for (let i = 0; i < t.batch.length; i++) {
        let o = t.batch[i], s = o.modelName ? `${o.modelName}.${o.action}` : o.action, a = e.root(s);
        n.push({ ...o, query: r.parameterizeFieldSelection(o.query, a?.argsNodeId, a?.outputNodeId) });
      }
      return { parameterizedBatch: { ...t, batch: n }, placeholderValues: r.getPlaceholderValues() };
    }
    __name(ho, "ho");
    var Fn = class {
      static {
        __name(this, "Fn");
      }
      #e;
      #t = /* @__PURE__ */ new Map();
      #r = /* @__PURE__ */ new Map();
      #i = 1;
      constructor(e) {
        this.#e = e;
      }
      getPlaceholderValues() {
        return Object.fromEntries(this.#t);
      }
      #o(e, r) {
        let n = am(e, r), i = this.#r.get(n);
        if (i !== void 0) return Nu(i, r);
        let o = `%${this.#i++}`;
        return this.#r.set(n, o), this.#t.set(o, e), Nu(o, r);
      }
      parameterizeFieldSelection(e, r, n) {
        let i = this.#e.inputNode(r), o = this.#e.outputNode(n), s = { ...e };
        return e.arguments && e.arguments.$type !== "Raw" && (s.arguments = this.#s(e.arguments, i)), e.selection && (s.selection = this.#c(e.selection, o)), s;
      }
      #s(e, r) {
        if (!r) return e;
        let n = {};
        for (let [i, o] of Object.entries(e)) {
          let s = this.#e.inputEdge(r, i);
          s ? n[i] = this.#a(o, s) : n[i] = o;
        }
        return n;
      }
      #a(e, r) {
        let n = Ln(e);
        switch (n.kind) {
          case "null":
            return e;
          case "structural":
            return e;
          case "primitive":
            return this.#n(n.value, r);
          case "taggedScalar":
            return this.#l(e, n.tag, r);
          case "array":
            return this.#u(n.items, e, r);
          case "object":
            return this.#p(n.entries, r);
          default:
            throw new Error(`Unknown value kind ${n.kind}`);
        }
      }
      #n(e, r) {
        if (rt(r, tt.ParamEnum) && r.enumNameIndex !== void 0 && typeof e == "string") {
          let o = this.#e.enumValues(r);
          if (o && Object.hasOwn(o, e)) {
            let s = { type: "Enum" };
            return this.#o(o[e], s);
          }
        }
        if (!rt(r, tt.ParamScalar)) return e;
        let n = ht(r);
        if (n === 0) return e;
        let i = yo(e);
        return Mu(i, n) ? (n & Te.Json && (e = JSON.stringify(e)), this.#o(e, i)) : e;
      }
      #l(e, r, n) {
        if (!rt(n, tt.ParamScalar)) return e;
        let i = ht(n);
        if (i === 0 || !Lu(r, i)) return e;
        let o = _u(e.$type), s = Fu(e);
        return this.#o(s, o);
      }
      #u(e, r, n) {
        if (rt(n, tt.ParamScalar) && ht(n) & Te.Json) {
          let i = Je(Ge(e)), o = { type: "Json" };
          return this.#o(i, o);
        }
        if (rt(n, tt.ParamEnum)) {
          let i = this.#e.enumValues(n);
          if (i && e.every((o) => typeof o == "string" && Object.hasOwn(i, o))) {
            let o = { type: "List", inner: { type: "Enum" } };
            return this.#o(e, o);
          }
        }
        if (rt(n, tt.ParamListScalar) && e.every((o) => dm(o, n)) && e.length > 0) {
          let o = e.map((m) => mm(m)), a = { type: "List", inner: cm(e) };
          return this.#o(o, a);
        }
        if (rt(n, tt.ListObject)) {
          let i = this.#e.inputNode(n.childNodeId);
          if (i) return e.map((o) => ku(o) ? this.#s(o, i) : o);
        }
        return r;
      }
      #p(e, r) {
        if (rt(r, tt.Object)) {
          let i = this.#e.inputNode(r.childNodeId);
          if (i) return this.#s(e, i);
        }
        if (ht(r) & Te.Json) {
          let i = Je(Ge(e)), o = { type: "Json" };
          return this.#o(i, o);
        }
        return e;
      }
      #c(e, r) {
        if (!e || !r) return e;
        let n = {};
        for (let [i, o] of Object.entries(e)) {
          if (i === "$scalars" || i === "$composites" || typeof o == "boolean") {
            n[i] = o;
            continue;
          }
          let s = this.#e.outputEdge(r, i);
          if (s) {
            let a = o, m = this.#e.inputNode(s.argsNodeId), h = this.#e.outputNode(s.outputNodeId), E = { selection: a.selection ? this.#c(a.selection, h) : {} };
            a.arguments && (E.arguments = this.#s(a.arguments, m)), n[i] = E;
          } else n[i] = o;
        }
        return n;
      }
    };
    function Nu(t, e) {
      return { $type: "Param", value: { name: t, ...e } };
    }
    __name(Nu, "Nu");
    function Du(t) {
      return t.type === "List" ? `List<${Du(t.inner)}>` : t.type;
    }
    __name(Du, "Du");
    function sm(t) {
      return ArrayBuffer.isView(t) ? w.from(t.buffer, t.byteOffset, t.byteLength).toString("base64") : JSON.stringify(t);
    }
    __name(sm, "sm");
    function am(t, e) {
      let r = Du(e), n = sm(t);
      return `${r}:${n}`;
    }
    __name(am, "am");
    var um = 2 ** 31 - 1;
    var lm = -(2 ** 31);
    function yo(t) {
      switch (typeof t) {
        case "boolean":
          return { type: "Boolean" };
        case "number":
          return Number.isInteger(t) ? lm <= t && t <= um ? { type: "Int" } : { type: "BigInt" } : { type: "Float" };
        case "string":
          return { type: "String" };
        default:
          throw new Error("unreachable");
      }
    }
    __name(yo, "yo");
    function Mu({ type: t }, e) {
      switch (t) {
        case "Boolean":
          return (e & Te.Boolean) !== 0;
        case "Int":
          return (e & (Te.Int | Te.BigInt | Te.Float)) !== 0;
        case "BigInt":
          return (e & Te.BigInt) !== 0;
        case "Float":
          return (e & Te.Float) !== 0;
        case "String":
          return (e & Te.String) !== 0;
        default:
          return false;
      }
    }
    __name(Mu, "Mu");
    function _u(t) {
      switch (t) {
        case "BigInt":
        case "Bytes":
        case "DateTime":
        case "Json":
          return { type: t };
        case "Decimal":
          return { type: "Float" };
        default:
          return;
      }
    }
    __name(_u, "_u");
    function cm(t) {
      let e = { type: "Any" };
      for (let r of t) {
        let n = Ln(r), i;
        switch (n.kind) {
          case "primitive":
            i = yo(n.value);
            break;
          case "taggedScalar":
            i = _u(n.tag) ?? { type: "Any" };
            break;
          default:
            return { type: "Any" };
        }
        e = pm(e, i);
      }
      return e;
    }
    __name(cm, "cm");
    function pm(t, e) {
      if (t.type === "Any") return e;
      if (e.type === "Any" || t.type === e.type) return t;
      let r = { Int: 0, BigInt: 1, Float: 2 }, n = r[t.type], i = r[e.type];
      return n !== void 0 && i !== void 0 ? n >= i ? t : e : { type: "Any" };
    }
    __name(pm, "pm");
    function Lu(t, e) {
      switch (t) {
        case "DateTime":
          return (e & Te.DateTime) !== 0;
        case "Decimal":
          return (e & Te.Decimal) !== 0;
        case "BigInt":
          return (e & Te.BigInt) !== 0;
        case "Bytes":
          return (e & Te.Bytes) !== 0;
        case "Json":
          return (e & Te.Json) !== 0;
        default:
          return false;
      }
    }
    __name(Lu, "Lu");
    function dm(t, e) {
      let r = Ln(t);
      switch (r.kind) {
        case "structural":
          return false;
        case "null":
          return false;
        case "primitive": {
          let n = yo(r.value), i = ht(e);
          return i !== 0 && Mu(n, i);
        }
        case "taggedScalar": {
          let n = ht(e);
          return n !== 0 && Lu(r.tag, n);
        }
        default:
          return false;
      }
    }
    __name(dm, "dm");
    function mm(t) {
      return Ou(t) ? Fu(t) : t;
    }
    __name(mm, "mm");
    function Fu(t) {
      return t.value;
    }
    __name(Fu, "Fu");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    async function fm() {
      return globalThis.crypto ?? await Promise.resolve().then(() => (Kr(), ls));
    }
    __name(fm, "fm");
    async function $u() {
      return (await fm()).randomUUID();
    }
    __name($u, "$u");
    u();
    l();
    c();
    p();
    d();
    async function Uu(t, e) {
      return new Promise((r) => {
        t.addEventListener(e, r, { once: true });
      });
    }
    __name(Uu, "Uu");
    u();
    l();
    c();
    p();
    d();
    var Ne = class extends be {
      static {
        __name(this, "Ne");
      }
      name = "TransactionManagerError";
      constructor(e, r) {
        super("Transaction API error: " + e, "P2028", r);
      }
    };
    var Ct = class extends Ne {
      static {
        __name(this, "Ct");
      }
      constructor() {
        super("Transaction not found. Transaction ID is invalid, refers to an old closed transaction Prisma doesn't have information about anymore, or was obtained before disconnecting.");
      }
    };
    var $n = class extends Ne {
      static {
        __name(this, "$n");
      }
      constructor(e) {
        super(`Transaction already closed: A ${e} cannot be executed on a committed transaction.`);
      }
    };
    var Un = class extends Ne {
      static {
        __name(this, "Un");
      }
      constructor(e) {
        super(`Transaction already closed: A ${e} cannot be executed on a transaction that was rolled back.`);
      }
    };
    var Ur = class extends Ne {
      static {
        __name(this, "Ur");
      }
      constructor() {
        super("Unable to start a transaction in the given time.");
      }
    };
    var Vn = class extends Ne {
      static {
        __name(this, "Vn");
      }
      constructor(e, { timeout: r, timeTaken: n }) {
        super(`A ${e} cannot be executed on an expired transaction. The timeout for this transaction was ${r} ms, however ${n} ms passed since the start of the transaction. Consider increasing the interactive transaction timeout or doing less work in the transaction.`, { operation: e, timeout: r, timeTaken: n });
      }
    };
    var nt = class extends Ne {
      static {
        __name(this, "nt");
      }
      constructor(e) {
        super(`Internal Consistency Error: ${e}`);
      }
    };
    var qn = class extends Ne {
      static {
        __name(this, "qn");
      }
      constructor(e) {
        super(`Invalid isolation level: ${e}`, { isolationLevel: e });
      }
    };
    var gm = 100;
    var hm = 2e3;
    function ym() {
      let t, e = new Promise((r) => {
        t = r;
      });
      return { abortController: new AbortController(), settled: e, markSettled: t };
    }
    __name(ym, "ym");
    var It = ye("prisma:client:transactionManager");
    var wm = /* @__PURE__ */ __name(() => ({ sql: "COMMIT", args: [], argTypes: [] }), "wm");
    var Vu = /* @__PURE__ */ __name(() => ({ sql: "ROLLBACK", args: [], argTypes: [] }), "Vu");
    var bm = /* @__PURE__ */ __name(() => ({ sql: '-- Implicit "COMMIT" query via underlying driver', args: [], argTypes: [] }), "bm");
    var xm = /* @__PURE__ */ __name(() => ({ sql: '-- Implicit "ROLLBACK" query via underlying driver', args: [], argTypes: [] }), "xm");
    var Vr = class {
      static {
        __name(this, "Vr");
      }
      transactions = /* @__PURE__ */ new Map();
      closedTransactions = [];
      #e = /* @__PURE__ */ new Set();
      driverAdapter;
      transactionOptions;
      tracingHelper;
      #t;
      #r;
      constructor({ driverAdapter: e, transactionOptions: r, tracingHelper: n, onQuery: i, provider: o }) {
        this.driverAdapter = e, this.transactionOptions = r, this.tracingHelper = n, this.#t = i, this.#r = o;
      }
      async startInternalTransaction(e) {
        let r = e !== void 0 ? this.#h(e) : {};
        return await this.tracingHelper.runInChildSpan("start_transaction", () => this.#i(r));
      }
      async startTransaction(e) {
        let r = e !== void 0 ? this.#h(e) : this.transactionOptions;
        return await this.tracingHelper.runInChildSpan("start_transaction", () => this.#i(r));
      }
      async #i(e) {
        if (e.newTxId) return await this.#d(e.newTxId, "start", async (o) => {
          if (o.status !== "running") throw new nt(`Transaction in invalid state ${o.status} when starting a nested transaction.`);
          if (!o.transaction) throw new nt("Transaction missing underlying driver transaction when starting a nested transaction.");
          o.depth += 1;
          let s = this.#a(o);
          o.savepoints.push(s);
          try {
            await this.#n(o.transaction)(s);
          } catch (a) {
            throw o.depth -= 1, o.savepoints.pop(), a;
          }
          return { id: o.id };
        });
        let r = ym(), { abortController: n } = r;
        this.#e.add(r);
        let i;
        try {
          let o = { id: await $u(), status: "waiting", timer: void 0, timeout: e.timeout, startedAt: Date.now(), transaction: void 0, operationQueue: Promise.resolve(), depth: 1, savepoints: [], savepointCounter: 0 };
          if (n.signal.aborted) throw new Ur();
          let s = qu(() => n.abort(), e.maxWait);
          s?.unref?.();
          let a = this.driverAdapter.startTransaction(e.isolationLevel).catch(mt);
          switch (o.transaction = await Promise.race([a.finally(() => clearTimeout(s)), Uu(n.signal, "abort").then(() => {
          })]), this.transactions.set(o.id, o), o.status) {
            case "waiting":
              if (n.signal.aborted) throw o.transaction = void 0, i = this.#o(a), await this.#f(o, "timed_out"), new Ur();
              return o.status = "running", o.startedAt = Date.now(), o.timer = this.#c(o.id, e.timeout), { id: o.id };
            case "timed_out":
            case "running":
            case "committed":
            case "rolled_back":
              throw new nt(`Transaction in invalid state ${o.status} although it just finished startup.`);
            default:
              return Y(o.status, "Unknown transaction status.");
          }
        } finally {
          this.#e.delete(r), i ? i.finally(r.markSettled) : r.markSettled();
        }
      }
      async #o(e) {
        try {
          let r = await e;
          if (r.options.usePhantomQuery) await r.rollback();
          else try {
            await r.executeRaw(Vu());
          } finally {
            await r.rollback();
          }
        } catch (r) {
          It("error in discarded transaction:", r);
        }
      }
      async commitTransaction(e) {
        return await this.tracingHelper.runInChildSpan("commit_transaction", async () => {
          await this.#d(e, "commit", async (r) => {
            if (r.depth > 1) {
              if (!r.transaction) throw new Ct();
              let n = r.savepoints.at(-1);
              if (!n) throw new nt(`Missing savepoint for nested commit. Depth: ${r.depth}, transactionId: ${r.id}`);
              try {
                await this.#u(r.transaction, n);
              } finally {
                r.savepoints.pop(), r.depth -= 1;
              }
              return;
            }
            await this.#f(r, "committed");
          });
        });
      }
      async rollbackTransaction(e) {
        return await this.tracingHelper.runInChildSpan("rollback_transaction", async () => {
          await this.#d(e, "rollback", async (r) => {
            if (r.depth > 1) {
              if (!r.transaction) throw new Ct();
              let n = r.savepoints.at(-1);
              if (!n) throw new nt(`Missing savepoint for nested rollback. Depth: ${r.depth}, transactionId: ${r.id}`);
              try {
                await this.#l(r.transaction)(n), await this.#u(r.transaction, n);
              } finally {
                r.savepoints.pop(), r.depth -= 1;
              }
              return;
            }
            await this.#f(r, "rolled_back");
          });
        });
      }
      async getTransaction(e, r) {
        let n = this.#s(e.id, r);
        if (n.status === "closing" && (await n.closing, n = this.#s(e.id, r)), !n.transaction) throw new Ct();
        return n.transaction;
      }
      #s(e, r) {
        let n = this.transactions.get(e);
        if (!n) {
          let i = this.closedTransactions.find((o) => o.id === e);
          if (i) switch (It("Transaction already closed.", { transactionId: e, status: i.status }), i.status) {
            case "closing":
            case "waiting":
            case "running":
              throw new nt("Active transaction found in closed transactions list.");
            case "committed":
              throw new $n(r);
            case "rolled_back":
              throw new Un(r);
            case "timed_out":
              throw new Vn(r, { timeout: i.timeout, timeTaken: Date.now() - i.startedAt });
          }
          else throw It("Transaction not found.", e), new Ct();
        }
        if (["committed", "rolled_back", "timed_out"].includes(n.status)) throw new nt("Closed transaction found in active transactions map.");
        return n;
      }
      async cancelAllTransactions() {
        let e = [...this.#e];
        for (let { abortController: r } of e) r.abort();
        await Promise.allSettled([...[...this.transactions.values()].map((r) => this.#m(r, async () => {
          let n = this.transactions.get(r.id);
          n && await this.#f(n, "rolled_back");
        })), ...e.map(({ settled: r }) => Em(r, hm))]);
      }
      #a(e) {
        return `prisma_sp_${e.savepointCounter++}`;
      }
      #n(e) {
        if (e.createSavepoint) return e.createSavepoint.bind(e);
        throw new Ne(`Nested transactions are not supported by adapter "${e.adapterName}" (${e.provider}): createSavepoint is not implemented.`);
      }
      #l(e) {
        if (e.rollbackToSavepoint) return e.rollbackToSavepoint.bind(e);
        throw new Ne(`Nested transactions are not supported by adapter "${e.adapterName}" (${e.provider}): rollbackToSavepoint is not implemented.`);
      }
      async #u(e, r) {
        e.releaseSavepoint && await e.releaseSavepoint(r);
      }
      #p(e) {
        It("Transaction already committed or rolled back when timeout happened.", e);
      }
      #c(e, r) {
        let n = Date.now(), i = qu(async () => {
          try {
            It("Transaction timed out.", { transactionId: e, timeoutStartedAt: n, timeout: r });
            let o = this.transactions.get(e);
            if (!o) {
              this.#p(e);
              return;
            }
            await this.#m(o, async () => {
              let s = this.transactions.get(e);
              s && ["running", "waiting"].includes(s.status) ? await this.#f(s, "timed_out") : this.#p(e);
            });
          } catch (o) {
            It("Error while closing timed-out transaction.", { transactionId: e, error: o });
          }
        }, r);
        return i?.unref?.(), i;
      }
      async #d(e, r, n) {
        let i = this.#s(e, r);
        return await this.#m(i, async () => {
          let o = this.#s(e, r);
          return await n(o);
        });
      }
      async #m(e, r) {
        let n = e.operationQueue, i;
        e.operationQueue = new Promise((o) => {
          i = o;
        }), await n;
        try {
          return await r();
        } finally {
          i();
        }
      }
      async #f(e, r) {
        let n = /* @__PURE__ */ __name(async () => {
          It("Closing transaction.", { transactionId: e.id, status: r });
          try {
            if (e.transaction && r === "committed") if (e.transaction.options.usePhantomQuery) await this.#g(bm(), e.transaction, () => e.transaction.commit());
            else {
              let i = wm();
              await this.#g(i, e.transaction, () => e.transaction.executeRaw(i)).then(() => e.transaction.commit(), (o) => {
                let s = /* @__PURE__ */ __name(() => Promise.reject(o), "s");
                return e.transaction.rollback().then(s, s);
              });
            }
            else if (e.transaction) if (e.transaction.options.usePhantomQuery) await this.#g(xm(), e.transaction, () => e.transaction.rollback());
            else {
              let i = Vu();
              try {
                await this.#g(i, e.transaction, () => e.transaction.executeRaw(i));
              } finally {
                await e.transaction.rollback();
              }
            }
          } finally {
            e.status = r, clearTimeout(e.timer), e.timer = void 0, this.transactions.delete(e.id), this.closedTransactions.push(e), this.closedTransactions.length > gm && this.closedTransactions.shift();
          }
        }, "n");
        e.status === "closing" ? (await e.closing, this.#s(e.id, r === "committed" ? "commit" : "rollback")) : await Object.assign(e, { status: "closing", reason: r, closing: n() }).closing;
      }
      #h(e) {
        if (!e.timeout) throw new Ne("timeout is required");
        if (!e.maxWait) throw new Ne("maxWait is required");
        if (e.isolationLevel === "SNAPSHOT") throw new qn(e.isolationLevel);
        return { ...e, timeout: e.timeout, maxWait: e.maxWait };
      }
      #g(e, r, n) {
        return Sn({ query: e, execute: n, provider: this.#r ?? r.provider, tracingHelper: this.tracingHelper, onQuery: this.#t });
      }
    };
    function qu(t, e) {
      return e !== void 0 ? setTimeout(t, e) : void 0;
    }
    __name(qu, "qu");
    function Em(t, e) {
      let r, n = new Promise((i) => {
        r = setTimeout(i, e), r?.unref?.();
      });
      return Promise.race([t, n]).finally(() => clearTimeout(r));
    }
    __name(Em, "Em");
    var ve = require_dist();
    var Bn = "7.10.1";
    u();
    l();
    c();
    p();
    d();
    var Bu = { bigint: "bigint", date: "datetime", decimal: "decimal", bytes: "bytes" };
    function Qu(t) {
      let e;
      try {
        e = JSON.parse(t);
      } catch (i) {
        throw new Error(`Received invalid serialized parameters: ${i.message}`);
      }
      if (!Array.isArray(e)) throw new Error("Received invalid serialized parameters: expected an array");
      let r = e.map((i) => Ju(i)), n = e.map((i) => Tm(i));
      return { args: r, argTypes: n };
    }
    __name(Qu, "Qu");
    function Ju(t) {
      if (Array.isArray(t)) return t.map((e) => Ju(e));
      if (typeof t == "object" && t !== null && "prisma__value" in t) {
        if (!("prisma__type" in t)) throw new Error("Invalid serialized parameter, prisma__type should be present when prisma__value is present");
        return `${t.prisma__value}`;
      }
      return typeof t == "object" && t !== null ? JSON.stringify(t) : t;
    }
    __name(Ju, "Ju");
    function Tm(t) {
      return Array.isArray(t) ? { scalarType: t.length > 0 ? ju(t[0]) : "unknown", arity: "list" } : { scalarType: ju(t), arity: "scalar" };
    }
    __name(Tm, "Tm");
    function ju(t) {
      return typeof t == "object" && t !== null && "prisma__type" in t && typeof t.prisma__type == "string" && t.prisma__type in Bu ? Bu[t.prisma__type] : typeof t == "number" ? "decimal" : typeof t == "string" ? "string" : "unknown";
    }
    __name(ju, "ju");
    u();
    l();
    c();
    p();
    d();
    function Gu(t, e) {
      return { batch: t, transaction: e?.kind === "batch" ? { isolationLevel: e.options.isolationLevel } : void 0 };
    }
    __name(Gu, "Gu");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    function Hu(t) {
      return t ? t.replace(/"(?:[^"\\]|\\.)*"/g, '"X"').replace(/[\s:\[]([+-]?([0-9]*[.])?[0-9]+)/g, (e) => `${e[0]}5`) : "";
    }
    __name(Hu, "Hu");
    u();
    l();
    c();
    p();
    d();
    function zu(t) {
      return t.split(`
`).map((e) => e.replace(/^\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z)\s*/, "").replace(/\+\d+\s*ms$/, "")).join(`
`);
    }
    __name(zu, "zu");
    u();
    l();
    c();
    p();
    d();
    var Wu = Mt(ws());
    function Ku({ title: t, user: e = "prisma", repo: r = "prisma", template: n = "bug_report.yml", body: i }) {
      return (0, Wu.default)({ user: e, repo: r, template: n, title: t, body: i });
    }
    __name(Ku, "Ku");
    function Xu({ version: t, binaryTarget: e, title: r, description: n, engineVersion: i, database: o, query: s }) {
      let a = is(6e3 - (s?.length ?? 0)), m = zu(Ut(a)), h = n ? `# Description
\`\`\`
${n}
\`\`\`` : "", E = Ut(`Hi Prisma Team! My Prisma Client just crashed. This is the report:
## Versions

| Name            | Version            |
|-----------------|--------------------|
| Node            | ${b.version?.padEnd(19)}| 
| OS              | ${e?.padEnd(19)}|
| Prisma Client   | ${t?.padEnd(19)}|
| Query Engine    | ${i?.padEnd(19)}|
| Database        | ${o?.padEnd(19)}|

${h}

## Logs
\`\`\`
${m}
\`\`\`

## Client Snippet
\`\`\`ts
// PLEASE FILL YOUR CODE SNIPPET HERE
\`\`\`

## Schema
\`\`\`prisma
// PLEASE ADD YOUR SCHEMA HERE IF POSSIBLE
\`\`\`

## Prisma Engine Query
\`\`\`
${s ? Hu(s) : ""}
\`\`\`
`), N = Ku({ title: r, body: E });
      return `${r}

This is a non-recoverable error which probably happens when the Prisma Query Engine has a panic.

${Wr(N)}

If you want the Prisma team to look into it, please open the link above \u{1F64F}
To increase the chance of success, please post your schema and a snippet of
how you used Prisma Client in the issue. 
`;
    }
    __name(Xu, "Xu");
    u();
    l();
    c();
    p();
    d();
    var jn = class t {
      static {
        __name(this, "t");
      }
      #e;
      #t;
      #r;
      #i;
      #o;
      constructor(e, r, n) {
        this.#e = e, this.#t = r, this.#r = n, this.#i = r.getConnectionInfo?.(), this.#o = Fr.forSql({ onQuery: this.#e.onQuery, tracingHelper: this.#e.tracingHelper, provider: this.#e.provider, connectionInfo: this.#i });
      }
      static async connect(e) {
        let r, n;
        try {
          r = await e.driverAdapterFactory.connect(), n = new Vr({ driverAdapter: r, transactionOptions: e.transactionOptions, tracingHelper: e.tracingHelper, onQuery: e.onQuery, provider: e.provider });
        } catch (i) {
          throw await r?.dispose(), i;
        }
        return new t(e, r, n);
      }
      getConnectionInfo() {
        let e = this.#i ?? { supportsRelationJoins: false };
        return Promise.resolve({ provider: this.#t.provider, connectionInfo: e });
      }
      async execute({ plan: e, placeholderValues: r, transaction: n, batchIndex: i, queryInfo: o }) {
        let s = n ? await this.#r.getTransaction(n, i !== void 0 ? "batch query" : "query") : this.#t;
        return await this.#o.run(e, { queryable: s, transactionManager: n ? { enabled: false } : { enabled: true, manager: this.#r }, scope: r, sqlCommenter: this.#e.sqlCommenters && { plugins: this.#e.sqlCommenters, queryInfo: o } });
      }
      async startTransaction(e) {
        return { ...await this.#r.startTransaction(e), payload: void 0 };
      }
      async commitTransaction(e) {
        await this.#r.commitTransaction(e.id);
      }
      async rollbackTransaction(e) {
        await this.#r.rollbackTransaction(e.id);
      }
      async disconnect() {
        try {
          await this.#r.cancelAllTransactions();
        } finally {
          await this.#t.dispose();
        }
      }
      apiKey() {
        return null;
      }
    };
    u();
    l();
    c();
    p();
    d();
    var Qn = class {
      static {
        __name(this, "Qn");
      }
      #e;
      #t;
      #r;
      constructor(e = 1e3) {
        this.#e = /* @__PURE__ */ new Map(), this.#t = /* @__PURE__ */ new Map(), this.#r = e;
      }
      getSingle(e) {
        let r = this.#e.get(e);
        return r && (this.#e.delete(e), this.#e.set(e, r)), r;
      }
      setSingle(e, r) {
        if (this.#e.has(e)) {
          this.#e.delete(e), this.#e.set(e, r);
          return;
        }
        if (this.#e.size >= this.#r) {
          let n = this.#e.keys().next().value;
          n !== void 0 && this.#e.delete(n);
        }
        this.#e.set(e, r);
      }
      getBatch(e) {
        let r = this.#t.get(e);
        return r && (this.#t.delete(e), this.#t.set(e, r)), r;
      }
      setBatch(e, r) {
        if (this.#t.has(e)) {
          this.#t.delete(e), this.#t.set(e, r);
          return;
        }
        if (this.#t.size >= this.#r) {
          let n = this.#t.keys().next().value;
          n !== void 0 && this.#t.delete(n);
        }
        this.#t.set(e, r);
      }
      clear() {
        this.#e.clear(), this.#t.clear();
      }
      get size() {
        return this.#e.size + this.#t.size;
      }
      get singleCacheSize() {
        return this.#e.size;
      }
      get batchCacheSize() {
        return this.#t.size;
      }
    };
    u();
    l();
    c();
    p();
    d();
    var nl = require_dist();
    u();
    l();
    c();
    p();
    d();
    var Jn = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
    function Zu(t, e, r) {
      let n = r || {}, i = n.encode || encodeURIComponent;
      if (typeof i != "function") throw new TypeError("option encode is invalid");
      if (!Jn.test(t)) throw new TypeError("argument name is invalid");
      let o = i(e);
      if (o && !Jn.test(o)) throw new TypeError("argument val is invalid");
      let s = t + "=" + o;
      if (n.maxAge !== void 0 && n.maxAge !== null) {
        let a = n.maxAge - 0;
        if (Number.isNaN(a) || !Number.isFinite(a)) throw new TypeError("option maxAge is invalid");
        s += "; Max-Age=" + Math.floor(a);
      }
      if (n.domain) {
        if (!Jn.test(n.domain)) throw new TypeError("option domain is invalid");
        s += "; Domain=" + n.domain;
      }
      if (n.path) {
        if (!Jn.test(n.path)) throw new TypeError("option path is invalid");
        s += "; Path=" + n.path;
      }
      if (n.expires) {
        if (!vm(n.expires) || Number.isNaN(n.expires.valueOf())) throw new TypeError("option expires is invalid");
        s += "; Expires=" + n.expires.toUTCString();
      }
      if (n.httpOnly && (s += "; HttpOnly"), n.secure && (s += "; Secure"), n.priority) switch (typeof n.priority == "string" ? n.priority.toLowerCase() : n.priority) {
        case "low": {
          s += "; Priority=Low";
          break;
        }
        case "medium": {
          s += "; Priority=Medium";
          break;
        }
        case "high": {
          s += "; Priority=High";
          break;
        }
        default:
          throw new TypeError("option priority is invalid");
      }
      if (n.sameSite) switch (typeof n.sameSite == "string" ? n.sameSite.toLowerCase() : n.sameSite) {
        case true: {
          s += "; SameSite=Strict";
          break;
        }
        case "lax": {
          s += "; SameSite=Lax";
          break;
        }
        case "strict": {
          s += "; SameSite=Strict";
          break;
        }
        case "none": {
          s += "; SameSite=None";
          break;
        }
        default:
          throw new TypeError("option sameSite is invalid");
      }
      return n.partitioned && (s += "; Partitioned"), s;
    }
    __name(Zu, "Zu");
    function vm(t) {
      return Object.prototype.toString.call(t) === "[object Date]" || t instanceof Date;
    }
    __name(vm, "vm");
    function Yu(t, e) {
      let r = (t || "").split(";").filter((m) => typeof m == "string" && !!m.trim()), n = r.shift() || "", i = Sm(n), o = i.name, s = i.value;
      try {
        s = e?.decode === false ? s : (e?.decode || decodeURIComponent)(s);
      } catch {
      }
      let a = { name: o, value: s };
      for (let m of r) {
        let h = m.split("="), E = (h.shift() || "").trimStart().toLowerCase(), N = h.join("=");
        switch (E) {
          case "expires": {
            a.expires = new Date(N);
            break;
          }
          case "max-age": {
            a.maxAge = Number.parseInt(N, 10);
            break;
          }
          case "secure": {
            a.secure = true;
            break;
          }
          case "httponly": {
            a.httpOnly = true;
            break;
          }
          case "samesite": {
            a.sameSite = N;
            break;
          }
          default:
            a[E] = N;
        }
      }
      return a;
    }
    __name(Yu, "Yu");
    function Sm(t) {
      let e = "", r = "", n = t.split("=");
      return n.length > 1 ? (e = n.shift(), r = n.join("=")) : r = t, { name: e, value: r };
    }
    __name(Sm, "Sm");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Gn = class extends Error {
      static {
        __name(this, "Gn");
      }
      clientVersion;
      cause;
      constructor(e, r) {
        super(e), this.clientVersion = r.clientVersion, this.cause = r.cause;
      }
      get [Symbol.toStringTag]() {
        return this.name;
      }
    };
    var Hn = class extends Gn {
      static {
        __name(this, "Hn");
      }
      isRetryable;
      constructor(e, r) {
        super(e, r), this.isRetryable = r.isRetryable ?? true;
      }
    };
    u();
    l();
    c();
    p();
    d();
    function el(t, e) {
      return { ...t, isRetryable: e };
    }
    __name(el, "el");
    var kt = class extends Hn {
      static {
        __name(this, "kt");
      }
      name = "InvalidDatasourceError";
      code = "P6001";
      constructor(e, r) {
        super(e, el(r, false));
      }
    };
    gr(kt, "InvalidDatasourceError");
    function tl(t) {
      let e = { clientVersion: t.clientVersion }, r;
      try {
        r = new URL(t.accelerateUrl);
      } catch (m) {
        let h = m.message;
        throw new kt(`Error validating \`accelerateUrl\`, the URL cannot be parsed, reason: ${h}`, e);
      }
      let { protocol: n, searchParams: i } = r;
      if (n !== "prisma:" && n !== Zr) throw new kt("Error validating `accelerateUrl`: the URL must start with the protocol `prisma://` or `prisma+postgres://`", e);
      let o = i.get("api_key");
      if (o === null || o.length < 1) throw new kt("Error validating `accelerateUrl`: the URL must contain a valid API key", e);
      let s = pi(r) ? "http:" : "https:";
      b.env.TEST_CLIENT_ENGINE_REMOTE_EXECUTOR && r.searchParams.has("use_http") && (s = "http:");
      let a = new URL(r.href.replace(n, s));
      return { apiKey: o, url: a };
    }
    __name(tl, "tl");
    u();
    l();
    c();
    p();
    d();
    var rl = Mt(ds());
    var zn = class {
      static {
        __name(this, "zn");
      }
      apiKey;
      tracingHelper;
      logLevel;
      logQueries;
      engineHash;
      constructor({ apiKey: e, tracingHelper: r, logLevel: n, logQueries: i, engineHash: o }) {
        this.apiKey = e, this.tracingHelper = r, this.logLevel = n, this.logQueries = i, this.engineHash = o;
      }
      build({ traceparent: e, transactionId: r } = {}) {
        let n = { Accept: "application/json", Authorization: `Bearer ${this.apiKey}`, "Content-Type": "application/json", "Prisma-Engine-Hash": this.engineHash, "Prisma-Engine-Version": rl.enginesVersion };
        this.tracingHelper.isEnabled() && (n.traceparent = e ?? this.tracingHelper.getTraceParent()), r && (n["X-Transaction-Id"] = r);
        let i = this.#e();
        return i.length > 0 && (n["X-Capture-Telemetry"] = i.join(", ")), n;
      }
      #e() {
        let e = [];
        return this.tracingHelper.isEnabled() && e.push("tracing"), this.logLevel && e.push(this.logLevel), this.logQueries && e.push("query"), e;
      }
    };
    u();
    l();
    c();
    p();
    d();
    function Am(t) {
      return t[0] * 1e3 + t[1] / 1e6;
    }
    __name(Am, "Am");
    function wo(t) {
      return new Date(Am(t));
    }
    __name(wo, "wo");
    var il = ye("prisma:client:clientEngine:remoteExecutor");
    var Wn = class {
      static {
        __name(this, "Wn");
      }
      #e;
      #t;
      #r;
      #i;
      #o;
      #s;
      constructor(e) {
        this.#e = e.clientVersion, this.#i = e.logEmitter, this.#o = e.tracingHelper, this.#s = e.sqlCommenters;
        let { url: r, apiKey: n } = tl({ clientVersion: e.clientVersion, accelerateUrl: e.accelerateUrl });
        this.#r = new bo(r), this.#t = new zn({ apiKey: n, engineHash: e.clientVersion, logLevel: e.logLevel, logQueries: e.logQueries, tracingHelper: e.tracingHelper });
      }
      async getConnectionInfo() {
        return await this.#a({ path: "/connection-info", method: "GET" });
      }
      async execute({ plan: e, placeholderValues: r, batchIndex: n, model: i, operation: o, transaction: s, customFetch: a, queryInfo: m }) {
        let h = m && this.#s?.length ? vn(this.#s, { query: m }) : void 0;
        return (await this.#a({ path: s ? `/transaction/${s.id}/query` : "/query", method: "POST", body: { model: i, operation: o, plan: e, params: r, comments: h && Object.keys(h).length > 0 ? h : void 0 }, batchRequestIdx: n, fetch: a })).data;
      }
      async startTransaction(e) {
        return { ...await this.#a({ path: "/transaction/start", method: "POST", body: e }), payload: void 0 };
      }
      async commitTransaction(e) {
        await this.#a({ path: `/transaction/${e.id}/commit`, method: "POST" });
      }
      async rollbackTransaction(e) {
        await this.#a({ path: `/transaction/${e.id}/rollback`, method: "POST" });
      }
      disconnect() {
        return Promise.resolve();
      }
      apiKey() {
        return this.#t.apiKey;
      }
      async #a({ path: e, method: r, body: n, fetch: i = globalThis.fetch, batchRequestIdx: o }) {
        let s = await this.#r.request({ method: r, path: e, headers: this.#t.build(), body: n, fetch: i });
        s.ok || await this.#n(s, o);
        let a = await s.json();
        return typeof a.extensions == "object" && a.extensions !== null && this.#l(a.extensions), a;
      }
      async #n(e, r) {
        let n = e.headers.get("Prisma-Error-Code"), i = await e.text(), o, s = i;
        try {
          o = JSON.parse(i);
        } catch {
          o = {};
        }
        typeof o.code == "string" && (n = o.code), typeof o.error == "string" ? s = o.error : typeof o.message == "string" ? s = o.message : typeof o.InvalidRequestError == "object" && o.InvalidRequestError !== null && typeof o.InvalidRequestError.reason == "string" && (s = o.InvalidRequestError.reason), s = s || `HTTP ${e.status}: ${e.statusText}`;
        let a = typeof o.meta == "object" && o.meta !== null ? o.meta : o;
        throw new nl.PrismaClientKnownRequestError(s, { clientVersion: this.#e, code: n ?? "P6000", batchRequestIdx: r, meta: a });
      }
      #l(e) {
        let r = e.logs ?? [];
        if (e.spans) this.#o.dispatchEngineSpans(e.spans, r, (n) => this.#u(n));
        else for (let n of r) this.#u(n);
      }
      #u(e) {
        switch (e.level) {
          case "debug":
          case "trace":
            il(e);
            break;
          case "error":
          case "warn":
          case "info": {
            this.#i.emit(e.level, { timestamp: wo(e.timestamp), message: e.attributes.message ?? "", target: e.target ?? "RemoteExecutor" });
            break;
          }
          case "query": {
            this.#i.emit("query", { query: e.attributes.query ?? "", timestamp: wo(e.timestamp), duration: e.attributes.duration_ms ?? 0, params: e.attributes.params ?? "", target: e.target ?? "RemoteExecutor" });
            break;
          }
          default:
            throw new Error(`Unexpected log level: ${e.level}`);
        }
      }
    };
    var bo = class {
      static {
        __name(this, "bo");
      }
      #e;
      #t;
      #r;
      constructor(e) {
        this.#e = e, this.#t = /* @__PURE__ */ new Map();
      }
      async request({ method: e, path: r, headers: n, body: i, fetch: o }) {
        let s = new URL(r, this.#e), a = this.#i(s);
        a && (n.Cookie = a), this.#r && (n["Accelerate-Query-Engine-Jwt"] = this.#r);
        let m = await o(s.href, { method: e, body: i !== void 0 ? JSON.stringify(i) : void 0, headers: n });
        return il(e, s, m.status, m.statusText), this.#r = m.headers.get("Accelerate-Query-Engine-Jwt") ?? void 0, this.#o(s, m), m;
      }
      #i(e) {
        let r = [], n = /* @__PURE__ */ new Date();
        for (let [i, o] of this.#t) {
          if (o.expires && o.expires < n) {
            this.#t.delete(i);
            continue;
          }
          let s = o.domain ?? e.hostname, a = o.path ?? "/";
          e.hostname.endsWith(s) && e.pathname.startsWith(a) && r.push(Zu(o.name, o.value));
        }
        return r.length > 0 ? r.join("; ") : void 0;
      }
      #o(e, r) {
        let n = r.headers.getSetCookie?.() || [];
        if (n.length === 0) {
          let i = r.headers.get("Set-Cookie");
          i && n.push(i);
        }
        for (let i of n) {
          let o = Yu(i), s = o.domain ?? e.hostname, a = o.path ?? "/", m = `${s}:${a}:${o.name}`;
          this.#t.set(m, { name: o.name, value: o.value, domain: s, path: a, expires: o.expires });
        }
      }
    };
    u();
    l();
    c();
    p();
    d();
    var Eo = require_dist();
    var xo = {};
    var ol = { async loadQueryCompiler(t) {
      let { clientVersion: e, compilerWasm: r } = t;
      if (r === void 0) throw new Eo.PrismaClientInitializationError("WASM query compiler was unexpectedly `undefined`", e);
      let n;
      return t.activeProvider === void 0 || xo[t.activeProvider] === void 0 ? (n = (async () => {
        let i = await r.getRuntime(), o = await r.getQueryCompilerWasmModule();
        if (o == null) throw new Eo.PrismaClientInitializationError("The loaded wasm module was unexpectedly `undefined` or `null` once loaded", e);
        let s = { [r.importName]: i }, a = new WebAssembly.Instance(o, s), m = a.exports.__wbindgen_start;
        return i.__wbg_set_wasm(a.exports), m(), i.QueryCompiler;
      })(), t.activeProvider !== void 0 && (xo[t.activeProvider] = n)) : n = xo[t.activeProvider], await n;
    } };
    var Rm = "P2038";
    var ut = ye("prisma:client:clientEngine");
    var ll = globalThis;
    ll.PRISMA_WASM_PANIC_REGISTRY = { set_message(t) {
      throw new ve.PrismaClientRustPanicError(t, Bn);
    } };
    var qr = class {
      static {
        __name(this, "qr");
      }
      name = "ClientEngine";
      #e;
      #t = { type: "disconnected" };
      #r;
      #i;
      #o;
      #s;
      config;
      datamodel;
      logEmitter;
      logQueries;
      logLevel;
      tracingHelper;
      #a;
      constructor(e, r) {
        if (e.accelerateUrl !== void 0) this.#i = { remote: true, accelerateUrl: e.accelerateUrl };
        else if (e.adapter) this.#i = { remote: false, driverAdapterFactory: e.adapter }, ut("Using driver adapter: %O", e.adapter);
        else throw new ve.PrismaClientInitializationError("PrismaClient requires a driver adapter to connect to your database, but none was provided. Pass one to the PrismaClient constructor, e.g. `new PrismaClient({ adapter })`. Learn more: https://pris.ly/d/driver-adapters", e.clientVersion, Rm);
        this.#r = r ?? ol, this.config = e, this.logQueries = e.logQueries ?? false, this.logLevel = e.logLevel ?? "error", this.logEmitter = e.logEmitter, this.datamodel = e.inlineSchema, this.tracingHelper = e.tracingHelper, this.#o = e.queryPlanCacheMaxSize === 0 ? void 0 : new Qn(e.queryPlanCacheMaxSize), this.#s = $r.deserialize(e.parameterizationSchema, (n) => {
          if (!Object.hasOwn(e.runtimeDataModel.enums, n)) return;
          let i = {};
          for (let o of e.runtimeDataModel.enums[n].values) i[o.name] = o.dbName ?? o.name;
          return i;
        }), e.enableDebugLogs && (this.logLevel = "debug"), this.logQueries && (this.#a = (n) => {
          this.logEmitter.emit("query", { ...n, params: Je(n.params), target: "ClientEngine" });
        });
      }
      async #n() {
        switch (this.#t.type) {
          case "disconnected": {
            let e = this.tracingHelper.runInChildSpan("connect", async () => {
              let r, n;
              try {
                r = await this.#l(), n = await this.#u(r);
              } catch (o) {
                throw this.#t = { type: "disconnected" }, n?.free(), await r?.disconnect(), o;
              }
              let i = { executor: r, queryCompiler: n };
              return this.#t = { type: "connected", engine: i }, i;
            });
            return this.#t = { type: "connecting", promise: e }, await e;
          }
          case "connecting":
            return await this.#t.promise;
          case "connected":
            return this.#t.engine;
          case "disconnecting":
            return await this.#t.promise, await this.#n();
        }
      }
      async #l() {
        return this.#i.remote ? new Wn({ clientVersion: this.config.clientVersion, accelerateUrl: this.#i.accelerateUrl, logEmitter: this.logEmitter, logLevel: this.logLevel, logQueries: this.logQueries, tracingHelper: this.tracingHelper, sqlCommenters: this.config.sqlCommenters }) : await jn.connect({ driverAdapterFactory: this.#i.driverAdapterFactory, tracingHelper: this.tracingHelper, transactionOptions: { ...this.config.transactionOptions, isolationLevel: this.#g(this.config.transactionOptions.isolationLevel) }, onQuery: this.#a, provider: this.config.activeProvider, sqlCommenters: this.config.sqlCommenters });
      }
      async #u(e) {
        let r = this.#e;
        r === void 0 && (r = await this.#r.loadQueryCompiler(this.config), this.#e = r);
        let { provider: n, connectionInfo: i } = await e.getConnectionInfo();
        try {
          return this.#m(() => new r({ datamodel: this.datamodel, provider: n, connectionInfo: i }), void 0, false);
        } catch (o) {
          throw this.#p(o);
        }
      }
      #p(e) {
        if (e instanceof ve.PrismaClientRustPanicError) return e;
        try {
          let r = JSON.parse(e.message);
          return new ve.PrismaClientInitializationError(r.message, this.config.clientVersion, r.error_code);
        } catch {
          return e;
        }
      }
      #c(e, r) {
        if (e instanceof ve.PrismaClientInitializationError) return e;
        if (e.code === "GenericFailure" && e.message?.startsWith("PANIC:")) return new ve.PrismaClientRustPanicError(sl(this, e.message, r), this.config.clientVersion);
        if (e instanceof be) return new ve.PrismaClientKnownRequestError(e.message, { code: e.code, meta: e.meta, clientVersion: this.config.clientVersion });
        try {
          let n = JSON.parse(e);
          return new ve.PrismaClientUnknownRequestError(`${n.message}
${n.backtrace}`, { clientVersion: this.config.clientVersion });
        } catch {
          return e;
        }
      }
      #d(e) {
        return e instanceof ve.PrismaClientRustPanicError ? e : typeof e.message == "string" && typeof e.code == "string" ? new ve.PrismaClientKnownRequestError(e.message, { code: e.code, meta: e.meta, clientVersion: this.config.clientVersion }) : typeof e.message == "string" ? new ve.PrismaClientUnknownRequestError(e.message, { clientVersion: this.config.clientVersion }) : e;
      }
      #m(e, r, n = true) {
        let i = ll.PRISMA_WASM_PANIC_REGISTRY.set_message, o;
        globalThis.PRISMA_WASM_PANIC_REGISTRY.set_message = (s) => {
          o = s;
        };
        try {
          return e();
        } finally {
          if (globalThis.PRISMA_WASM_PANIC_REGISTRY.set_message = i, o) throw this.#e = void 0, n && this.stop().catch((s) => ut("failed to disconnect:", s)), new ve.PrismaClientRustPanicError(sl(this, o, r), this.config.clientVersion);
        }
      }
      onBeforeExit() {
        throw new Error('"beforeExit" hook is not applicable to the client engine, it is only relevant and implemented for the binary engine. Please add your event listener to the `process` object directly instead.');
      }
      async start() {
        await this.#n();
      }
      async stop() {
        switch (this.#t.type) {
          case "disconnected":
            return;
          case "connecting":
            return await this.#t.promise, await this.stop();
          case "connected": {
            let e = this.#t.engine, r = this.tracingHelper.runInChildSpan("disconnect", async () => {
              try {
                await e.executor.disconnect(), e.queryCompiler.free();
              } finally {
                this.#t = { type: "disconnected" };
              }
            });
            return this.#t = { type: "disconnecting", promise: r }, await r;
          }
          case "disconnecting":
            return await this.#t.promise;
        }
      }
      version() {
        return "unknown";
      }
      async transaction(e, r, n) {
        let i, { executor: o } = await this.#n();
        try {
          if (e === "start") {
            let s = n;
            i = await o.startTransaction({ ...s, isolationLevel: this.#g(s.isolationLevel) });
          } else if (e === "commit") {
            let s = n;
            await o.commitTransaction(s);
          } else if (e === "rollback") {
            let s = n;
            await o.rollbackTransaction(s);
          } else st(e, "Invalid transaction action.");
        } catch (s) {
          throw this.#c(s);
        }
        return i ? { id: i.id, payload: void 0 } : void 0;
      }
      async request(e, { interactiveTransaction: r, customDataProxyFetch: n }) {
        ut("sending request");
        let { executor: i, queryCompiler: o } = await this.#n().catch((h) => {
          throw this.#c(h, JSON.stringify(e));
        }), s, a = {}, m = e.query;
        if (al(e)) s = ul(e);
        else {
          let { parameterizedQuery: h, placeholderValues: E } = go(e, this.#s), N = JSON.stringify(h);
          a = E, m = h.query;
          let $ = e.action !== "createMany" && e.action !== "createManyAndReturn", U = $ ? this.#o?.getSingle(N) : void 0;
          U ? (ut("query plan cache hit"), s = U) : (ut("query plan cache miss"), s = this.#f(h, N, o), $ && this.#o?.setSingle(N, s));
        }
        try {
          ut("query plan created", s);
          let h = await i.execute({ plan: s, model: e.modelName, operation: e.action, placeholderValues: a, transaction: r, batchIndex: void 0, customFetch: n?.(globalThis.fetch), queryInfo: { type: "single", modelName: e.modelName, action: e.action, query: m } });
          return ut("query plan executed"), { data: { [e.action]: h } };
        } catch (h) {
          throw this.#c(h, JSON.stringify(e));
        }
      }
      async requestBatch(e, { transaction: r, customDataProxyFetch: n }) {
        if (e.length === 0) return [];
        let i = e[0].action, o = e[0].modelName, s = Gu(e, r), a = JSON.stringify(s), { executor: m, queryCompiler: h } = await this.#n().catch((B) => {
          throw this.#c(B, a);
        }), E = o === void 0, N, $ = {}, U = e.map((B) => B.query);
        if (E) N = this.#h(e, a, h);
        else {
          let { parameterizedBatch: B, placeholderValues: q } = ho(s, this.#s), J = JSON.stringify(B);
          $ = q, U = B.batch.map((L) => L.query);
          let Z = this.#o?.getBatch(J);
          if (Z) ut("batch query plan cache hit"), N = Z;
          else {
            ut("batch query plan cache miss");
            try {
              N = this.#h(B.batch, J, h), this.#o?.setBatch(J, N);
            } catch (L) {
              throw this.#d(L);
            }
          }
        }
        try {
          let B;
          switch (r?.kind === "itx" && (B = r.options), N.type) {
            case "multi": {
              if (r?.kind !== "itx") {
                let L = r?.options, z = { maxWait: L?.maxWait ?? this.config.transactionOptions.maxWait, timeout: L?.timeout ?? this.config.transactionOptions.timeout, isolationLevel: L?.isolationLevel ?? this.config.transactionOptions.isolationLevel };
                B = await this.transaction("start", {}, z);
              }
              let q = [], J = false, Z;
              for (let [L, z] of N.plans.entries()) try {
                let ce = await m.execute({ plan: z, placeholderValues: $, model: e[L].modelName, operation: e[L].action, batchIndex: L, transaction: B, customFetch: n?.(globalThis.fetch), queryInfo: { type: "single", modelName: e[L].modelName, action: e[L].action, query: U[L] } });
                q.push({ data: { [e[L].action]: ce } });
              } catch (ce) {
                if (Z ??= r?.kind !== "batch" && e.every((Ie) => Ie.action === "findUnique" || Ie.action === "findUniqueOrThrow"), q.push(ce), J = true, !Z) break;
              }
              return B !== void 0 && r?.kind !== "itx" && (J ? await this.transaction("rollback", {}, B) : await this.transaction("commit", {}, B)), q;
            }
            case "compacted": {
              if (!e.every((Z) => Z.action === i && Z.modelName === o)) {
                let Z = e.map((z) => z.action).join(", "), L = e.map((z) => z.modelName).join(", ");
                throw new Error(`Internal error: All queries in a compacted batch must have the same action and model name, but received actions: [${Z}] and model names: [${L}]. This indicates a bug in the client. Please report this issue to the Prisma team with your query details.`);
              }
              if (o === void 0) throw new Error("Internal error: A compacted batch cannot contain raw queries. This indicates a bug in the client. Please report this issue to the Prisma team with your query details.");
              let q = await m.execute({ plan: N.plan, placeholderValues: $, model: o, operation: i, batchIndex: void 0, transaction: B, customFetch: n?.(globalThis.fetch), queryInfo: { type: "compacted", action: i, modelName: o, queries: U } });
              return _a(q, N, $).map((Z) => ({ data: { [i]: Z } }));
            }
          }
        } catch (B) {
          throw this.#c(B, a);
        }
      }
      async apiKey() {
        let { executor: e } = await this.#n();
        return e.apiKey();
      }
      #f(e, r, n) {
        try {
          return this.#m(() => this.#y({ queries: [e], execute: /* @__PURE__ */ __name(() => n.compile(r), "execute") }));
        } catch (i) {
          throw this.#d(i);
        }
      }
      #h(e, r, n) {
        if (e.every(al)) return { type: "multi", plans: e.map((i) => ul(i)) };
        try {
          return this.#m(() => this.#y({ queries: e, execute: /* @__PURE__ */ __name(() => n.compileBatch(r), "execute") }));
        } catch (i) {
          throw this.#d(i);
        }
      }
      #g(e) {
        switch (e) {
          case void 0:
            return;
          case "ReadUncommitted":
            return "READ UNCOMMITTED";
          case "ReadCommitted":
            return "READ COMMITTED";
          case "RepeatableRead":
            return "REPEATABLE READ";
          case "Serializable":
            return "SERIALIZABLE";
          case "Snapshot":
            return "SNAPSHOT";
          default:
            throw new ve.PrismaClientKnownRequestError(`Inconsistent column data: Conversion failed: Invalid isolation level \`${e}\``, { code: "P2023", clientVersion: this.config.clientVersion, meta: { providedIsolationLevel: e } });
        }
      }
      #y({ queries: e, execute: r }) {
        return this.tracingHelper.runInChildSpan({ name: "compile", attributes: { models: e.map((n) => n.modelName).filter((n) => n !== void 0), actions: e.map((n) => n.action) } }, r);
      }
    };
    function sl(t, e, r) {
      return Xu({ binaryTarget: void 0, title: e, version: t.config.clientVersion, engineVersion: "unknown", database: t.config.activeProvider, query: r });
    }
    __name(sl, "sl");
    function al(t) {
      return t.action === "queryRaw" || t.action === "executeRaw";
    }
    __name(al, "al");
    function ul(t) {
      let e = t.query.arguments.query, { args: r, argTypes: n } = Qu(t.query.arguments.parameters);
      return { type: t.action === "queryRaw" ? "query" : "execute", args: { type: "rawSql", sql: e, args: r, argTypes: n } };
    }
    __name(ul, "ul");
    function cl(t) {
      return new qr(t);
    }
    __name(cl, "cl");
    u();
    l();
    c();
    p();
    d();
    var pl = /* @__PURE__ */ __name((t) => ({ command: t }), "pl");
    u();
    l();
    c();
    p();
    d();
    var wl = require_dist();
    u();
    l();
    c();
    p();
    d();
    var dl = /* @__PURE__ */ __name((t) => t.strings.reduce((e, r, n) => `${e}@P${n}${r}`), "dl");
    u();
    l();
    c();
    p();
    d();
    var Kn = require_dist();
    function ir(t, e) {
      try {
        return ml(t, "fast", e);
      } catch (r) {
        if (r instanceof TypeError) return ml(t, "slow", e);
        throw r;
      }
    }
    __name(ir, "ir");
    function ml(t, e, r) {
      return JSON.stringify(t.map((n) => gl(n, e, r)));
    }
    __name(ml, "ml");
    function gl(t, e, r) {
      if (Array.isArray(t)) return t.map((n) => gl(n, e, r));
      if (typeof t == "bigint") return { prisma__type: "bigint", prisma__value: t.toString() };
      if (Vt(t)) {
        if (!qt(t)) throw new Kn.PrismaClientValidationError("Provided Date object is invalid", { clientVersion: r });
        return { prisma__type: "date", prisma__value: t.toJSON() };
      }
      if (Kn.Decimal.isDecimal(t)) return { prisma__type: "decimal", prisma__value: t.toJSON() };
      if (w.isBuffer(t)) return { prisma__type: "bytes", prisma__value: t.toString("base64") };
      if (Cm(t)) return { prisma__type: "bytes", prisma__value: w.from(t).toString("base64") };
      if (ArrayBuffer.isView(t)) {
        let { buffer: n, byteOffset: i, byteLength: o } = t;
        return { prisma__type: "bytes", prisma__value: w.from(n, i, o).toString("base64") };
      }
      return typeof t == "object" && e === "slow" ? hl(t) : t;
    }
    __name(gl, "gl");
    function Cm(t) {
      return t instanceof ArrayBuffer || t instanceof SharedArrayBuffer ? true : typeof t == "object" && t !== null ? t[Symbol.toStringTag] === "ArrayBuffer" || t[Symbol.toStringTag] === "SharedArrayBuffer" : false;
    }
    __name(Cm, "Cm");
    function hl(t) {
      if (typeof t != "object" || t === null) return t;
      if (typeof t.toJSON == "function") return t.toJSON();
      if (Array.isArray(t)) return t.map(fl);
      let e = {};
      for (let r of Object.keys(t)) e[r] = fl(t[r]);
      return e;
    }
    __name(hl, "hl");
    function fl(t) {
      return typeof t == "bigint" ? t.toString() : hl(t);
    }
    __name(fl, "fl");
    var Im = /^(\s*alter\s)/i;
    var yl = ye("prisma:client");
    function Po(t, e, r, n) {
      if (!(t !== "postgresql" && t !== "cockroachdb") && r.length > 0 && Im.exec(e)) throw new Error(`Running ALTER using ${n} is not supported
Using the example below you can still execute your query with Prisma, but please note that it is vulnerable to SQL injection attacks and requires you to take care of input sanitization.

Example:
  await prisma.$executeRawUnsafe(\`ALTER USER prisma WITH PASSWORD '\${password}'\`)

More Information: https://pris.ly/d/execute-raw
`);
    }
    __name(Po, "Po");
    var To = /* @__PURE__ */ __name(({ clientMethod: t, activeProvider: e, clientVersion: r }) => (n) => {
      let i = "", o;
      if (hn(n)) i = n.sql, o = { values: ir(n.values, r), __prismaRawParameters__: true };
      else if (Array.isArray(n)) {
        let [s, ...a] = n;
        i = s, o = { values: ir(a || [], r), __prismaRawParameters__: true };
      } else switch (e) {
        case "sqlite":
        case "mysql": {
          i = n.sql, o = { values: ir(n.values, r), __prismaRawParameters__: true };
          break;
        }
        case "cockroachdb":
        case "postgresql":
        case "postgres": {
          i = n.text, o = { values: ir(n.values, r), __prismaRawParameters__: true };
          break;
        }
        case "sqlserver": {
          i = dl(n), o = { values: ir(n.values, r), __prismaRawParameters__: true };
          break;
        }
        default:
          throw new Error(`The ${e} provider does not support ${t}`);
      }
      return o?.values ? yl(`prisma.${t}(${i}, ${o.values})`) : yl(`prisma.${t}(${i})`), { query: i, parameters: o };
    }, "To");
    var bl = { requestArgsToMiddlewareArgs(t) {
      return [t.strings, ...t.values];
    }, middlewareArgsToRequestArgs(t) {
      let [e, ...r] = t;
      return new wl.Sql(e, r);
    } };
    var xl = { requestArgsToMiddlewareArgs(t) {
      return [t];
    }, middlewareArgsToRequestArgs(t) {
      return t[0];
    } };
    u();
    l();
    c();
    p();
    d();
    function vo(t) {
      return function(r, n) {
        let i, o = /* @__PURE__ */ __name((s = t) => {
          try {
            return s === void 0 || s?.kind === "itx" ? i ??= El(r(s)) : El(r(s));
          } catch (a) {
            return Promise.reject(a);
          }
        }, "o");
        return { get spec() {
          return n;
        }, then(s, a) {
          return o().then(s, a);
        }, catch(s) {
          return o().catch(s);
        }, finally(s) {
          return o().finally(s);
        }, requestTransaction(s) {
          let a = o(s);
          return a.requestTransaction ? a.requestTransaction(s) : a;
        }, [Symbol.toStringTag]: "PrismaPromise" };
      };
    }
    __name(vo, "vo");
    function El(t) {
      return typeof t.then == "function" ? t : Promise.resolve(t);
    }
    __name(El, "El");
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    u();
    l();
    c();
    p();
    d();
    var Pl = { name: "@prisma/instrumentation-contract", version: "7.10.1", description: "Shared types and utilities for Prisma instrumentation", main: "dist/index.js", module: "dist/index.mjs", types: "dist/index.d.ts", exports: { ".": { require: { types: "./dist/index.d.ts", default: "./dist/index.js" }, import: { types: "./dist/index.d.mts", default: "./dist/index.mjs" } } }, license: "Apache-2.0", homepage: "https://www.prisma.io", repository: { type: "git", url: "https://github.com/prisma/orm.git", directory: "packages/instrumentation-contract" }, bugs: "https://github.com/prisma/prisma/issues", scripts: { dev: "DEV=true tsx helpers/build.ts", build: "tsx helpers/build.ts", prepublishOnly: "pnpm run build", test: "vitest run" }, files: ["dist"], sideEffects: false, devDependencies: { "@opentelemetry/api": "1.9.0" }, peerDependencies: { "@opentelemetry/api": "^1.8" } };
    var Om = Pl.version.split(".")[0];
    var Nm = "PRISMA_INSTRUMENTATION";
    var Dm = `V${Om}_PRISMA_INSTRUMENTATION`;
    var Tl = globalThis;
    function vl() {
      let t = Tl[Dm];
      return t?.helper ? t.helper : Tl[Nm]?.helper;
    }
    __name(vl, "vl");
    var Mm = { isEnabled() {
      return false;
    }, getTraceParent() {
      return "00-10-10-00";
    }, dispatchEngineSpans(t, e, r) {
      for (let n of e) r(n);
    }, getActiveContext() {
    }, runInChildSpan(t, e) {
      return e();
    } };
    var So = class {
      static {
        __name(this, "So");
      }
      isEnabled() {
        return this.getTracingHelper().isEnabled();
      }
      getTraceParent(e) {
        return this.getTracingHelper().getTraceParent(e);
      }
      dispatchEngineSpans(e, r, n) {
        return this.getTracingHelper().dispatchEngineSpans(e, r, n);
      }
      getActiveContext() {
        return this.getTracingHelper().getActiveContext();
      }
      runInChildSpan(e, r) {
        return this.getTracingHelper().runInChildSpan(e, r);
      }
      getTracingHelper() {
        return vl() ?? Mm;
      }
    };
    function Sl() {
      return new So();
    }
    __name(Sl, "Sl");
    u();
    l();
    c();
    p();
    d();
    function Al(t, e = () => {
    }) {
      let r, n = new Promise((i) => r = i);
      return { then(i) {
        return --t === 0 && r(e()), i?.(n);
      } };
    }
    __name(Al, "Al");
    u();
    l();
    c();
    p();
    d();
    function Rl(t) {
      return typeof t == "string" ? t : t.reduce((e, r) => {
        let n = typeof r == "string" ? r : r.level;
        return n === "query" ? e : e && (r === "info" || e === "info") ? "info" : n;
      }, void 0);
    }
    __name(Rl, "Rl");
    u();
    l();
    c();
    p();
    d();
    var kl = require_dist();
    u();
    l();
    c();
    p();
    d();
    function Ro(t) {
      if (t.action !== "findUnique" && t.action !== "findUniqueOrThrow") return;
      let e = [];
      return t.modelName && e.push(t.modelName), t.query.arguments && e.push(Ao(t.query.arguments)), e.push(Ao(t.query.selection)), e.join("");
    }
    __name(Ro, "Ro");
    function Ao(t) {
      return `(${Object.keys(t).sort().map((r) => {
        let n = t[r];
        return typeof n == "object" && n !== null ? `(${r} ${Ao(n)})` : r;
      }).join(" ")})`;
    }
    __name(Ao, "Ao");
    u();
    l();
    c();
    p();
    d();
    var _m = { aggregate: false, aggregateRaw: false, createMany: true, createManyAndReturn: true, createOne: true, deleteMany: true, deleteOne: true, executeRaw: true, findFirst: false, findFirstOrThrow: false, findMany: false, findRaw: false, findUnique: false, findUniqueOrThrow: false, groupBy: false, queryRaw: false, runCommandRaw: true, updateMany: true, updateManyAndReturn: true, updateOne: true, upsertOne: true };
    function Co(t) {
      return _m[t];
    }
    __name(Co, "Co");
    u();
    l();
    c();
    p();
    d();
    var Xn = class {
      static {
        __name(this, "Xn");
      }
      constructor(e) {
        this.options = e;
        this.batches = {};
      }
      batches;
      tickActive = false;
      request(e) {
        let r = this.options.batchBy(e);
        return r ? (this.batches[r] || (this.batches[r] = [], this.tickActive || (this.tickActive = true, b.nextTick(() => {
          this.dispatchBatches(), this.tickActive = false;
        }))), new Promise((n, i) => {
          this.batches[r].push({ request: e, resolve: n, reject: i });
        })) : this.options.singleLoader(e);
      }
      dispatchBatches() {
        for (let e in this.batches) {
          let r = this.batches[e];
          delete this.batches[e], r.length === 1 ? this.options.singleLoader(r[0].request).then((n) => {
            n instanceof Error ? r[0].reject(n) : r[0].resolve(n);
          }).catch((n) => {
            r[0].reject(n);
          }) : (r.sort((n, i) => this.options.batchOrder(n.request, i.request)), this.options.batchLoader(r.map((n) => n.request)).then((n) => {
            if (n instanceof Error) for (let i = 0; i < r.length; i++) r[i].reject(n);
            else for (let i = 0; i < r.length; i++) {
              let o = n[i];
              o instanceof Error ? r[i].reject(o) : r[i].resolve(o);
            }
          }).catch((n) => {
            for (let i = 0; i < r.length; i++) r[i].reject(n);
          }));
        }
      }
      get [Symbol.toStringTag]() {
        return "DataLoader";
      }
    };
    u();
    l();
    c();
    p();
    d();
    var Cl = require_dist();
    function Ot(t, e) {
      if (e === null) return e;
      switch (t) {
        case "bigint":
          return BigInt(e);
        case "bytes":
          return new Uint8Array(w.from(e, "base64"));
        case "decimal":
          return new Cl.Decimal(e);
        case "datetime":
        case "date":
          return new Date(e);
        case "time":
          return /* @__PURE__ */ new Date(`1970-01-01T${e}Z`);
        case "bigint-array":
          return e.map((r) => Ot("bigint", r));
        case "bytes-array":
          return e.map((r) => Ot("bytes", r));
        case "decimal-array":
          return e.map((r) => Ot("decimal", r));
        case "datetime-array":
          return e.map((r) => Ot("datetime", r));
        case "date-array":
          return e.map((r) => Ot("date", r));
        case "time-array":
          return e.map((r) => Ot("time", r));
        default:
          return e;
      }
    }
    __name(Ot, "Ot");
    function Zn(t) {
      let e = [], r = Lm(t);
      for (let n = 0; n < t.rows.length; n++) {
        let i = t.rows[n], o = { ...r };
        for (let s = 0; s < i.length; s++) o[t.columns[s]] = Ot(t.types[s], i[s]);
        e.push(o);
      }
      return e;
    }
    __name(Zn, "Zn");
    function Lm(t) {
      let e = {};
      for (let r = 0; r < t.columns.length; r++) e[t.columns[r]] = null;
      return e;
    }
    __name(Lm, "Lm");
    u();
    l();
    c();
    p();
    d();
    function Il(t, e) {
      let { schema: r, name: n } = Fm(e), i = Object.entries(t.models).filter(([o, s]) => (s.dbName ?? o) === n);
      if (i.length <= 1) return i[0]?.[0];
      if (r !== void 0) {
        let o = i.filter(([, s]) => s.schema === r);
        if (o.length === 1) return o[0][0];
      }
    }
    __name(Il, "Il");
    function Fm(t) {
      let e = t.lastIndexOf(".");
      return e === -1 ? { schema: void 0, name: t } : { schema: t.slice(0, e), name: t.slice(e + 1) };
    }
    __name(Fm, "Fm");
    var $m = ye("prisma:client:request_handler");
    var Yn = class {
      static {
        __name(this, "Yn");
      }
      client;
      dataloader;
      logEmitter;
      constructor(e, r) {
        this.logEmitter = r, this.client = e, this.dataloader = new Xn({ batchLoader: Pa(async ({ requests: n, customDataProxyFetch: i }) => {
          let { transaction: o, otelParentCtx: s } = n[0], a = n.map((N) => N.protocolQuery), m = this.client._tracingHelper.getTraceParent(s), h = n.some((N) => Co(N.protocolQuery.action));
          return (await this.client._engine.requestBatch(a, { traceparent: m, transaction: Um(o), containsWrite: h, customDataProxyFetch: i })).map((N, $) => {
            if (N instanceof Error) return N;
            try {
              return this.mapQueryEngineResult(n[$], N);
            } catch (U) {
              return U;
            }
          });
        }), singleLoader: /* @__PURE__ */ __name(async (n) => {
          let i = n.transaction?.kind === "itx" ? Ol(n.transaction) : void 0, o = await this.client._engine.request(n.protocolQuery, { traceparent: this.client._tracingHelper.getTraceParent(), interactiveTransaction: i, isWrite: Co(n.protocolQuery.action), customDataProxyFetch: n.customDataProxyFetch });
          return this.mapQueryEngineResult(n, o);
        }, "singleLoader"), batchBy: /* @__PURE__ */ __name((n) => {
          if (n.transaction?.kind === "itx") {
            let i = Ro(n.protocolQuery);
            return `itx-${n.transaction.id}${i ? `-${i}` : ""}`;
          }
          return n.transaction?.id ? `transaction-${n.transaction.id}` : Ro(n.protocolQuery);
        }, "batchBy"), batchOrder(n, i) {
          return n.transaction?.kind === "batch" && i.transaction?.kind === "batch" ? n.transaction.index - i.transaction.index : 0;
        } });
      }
      async request(e) {
        try {
          return await this.dataloader.request(e);
        } catch (r) {
          let { clientMethod: n, callsite: i, transaction: o, args: s, modelName: a } = e;
          this.handleAndLogRequestError({ error: r, clientMethod: n, callsite: i, transaction: o, args: s, modelName: a, globalOmit: e.globalOmit });
        }
      }
      mapQueryEngineResult({ dataPath: e, unpacker: r }, n) {
        let i = n?.data, o = this.unpack(i, e, r);
        return b.env.PRISMA_CLIENT_GET_TIME ? { data: o } : o;
      }
      handleAndLogRequestError(e) {
        try {
          this.handleRequestError(e);
        } catch (r) {
          throw this.logEmitter && this.logEmitter.emit("error", { message: r.message, target: e.clientMethod, timestamp: /* @__PURE__ */ new Date() }), r;
        }
      }
      handleRequestError({ error: e, clientMethod: r, callsite: n, transaction: i, args: o, modelName: s, globalOmit: a }) {
        if ($m(e), Vm(e, i)) throw e;
        if (e instanceof K.PrismaClientKnownRequestError && qm(e)) {
          let h = Nl(e.meta);
          cn({ args: o, errors: [h], callsite: n, errorFormat: this.client._errorFormat, originalMethod: r, clientVersion: this.client._clientVersion, globalOmit: a });
        }
        let m = e.message;
        if (n && (m = tn({ callsite: n, originalMethod: r, isPanic: e.isPanic, showColors: this.client._errorFormat === "pretty", message: m })), m = this.sanitizeMessage(m), e.code) {
          let h = this.resolveErrorMeta(e.meta, e.code, s);
          throw new K.PrismaClientKnownRequestError(m, { code: e.code, clientVersion: this.client._clientVersion, meta: h, batchRequestIdx: e.batchRequestIdx });
        } else {
          if (e.isPanic) throw new K.PrismaClientRustPanicError(m, this.client._clientVersion);
          if (e instanceof K.PrismaClientUnknownRequestError) throw new K.PrismaClientUnknownRequestError(m, { clientVersion: this.client._clientVersion, batchRequestIdx: e.batchRequestIdx });
          if (e instanceof K.PrismaClientInitializationError) throw new K.PrismaClientInitializationError(m, this.client._clientVersion);
          if (e instanceof K.PrismaClientRustPanicError) throw new K.PrismaClientRustPanicError(m, this.client._clientVersion);
        }
        throw e.clientVersion = this.client._clientVersion, e;
      }
      resolveErrorMeta(e, r, n) {
        if (r !== "P2002" || typeof e?.table != "string") return n ? { modelName: n, ...e } : e;
        let i = { ...e };
        delete i.table;
        let o = Il(this.client._runtimeDataModel, e.table) ?? (typeof i.modelName == "string" ? i.modelName : n);
        return o !== void 0 ? { ...i, modelName: o } : i;
      }
      sanitizeMessage(e) {
        return this.client._errorFormat && this.client._errorFormat !== "pretty" ? Ut(e) : e;
      }
      unpack(e, r, n) {
        if (!e || (e.data && (e = e.data), !e)) return e;
        let i = Object.keys(e)[0], o = Object.values(e)[0], s = Bm(r), a = Si(o, s), m = i === "queryRaw" ? Zn(a) : Ge(a);
        return n ? n(m) : m;
      }
      get [Symbol.toStringTag]() {
        return "RequestHandler";
      }
    };
    function Um(t) {
      if (t) {
        if (t.kind === "batch") return { kind: "batch", options: { isolationLevel: t.isolationLevel, maxWait: t.maxWait, timeout: t.timeout } };
        if (t.kind === "itx") return { kind: "itx", options: Ol(t) };
        st(t, "Unknown transaction kind");
      }
    }
    __name(Um, "Um");
    function Ol(t) {
      return { id: t.id, payload: t.payload };
    }
    __name(Ol, "Ol");
    function Vm(t, e) {
      return (0, kl.hasBatchIndex)(t) && e?.kind === "batch" && t.batchRequestIdx !== e.index;
    }
    __name(Vm, "Vm");
    function qm(t) {
      return t.code === "P2009" || t.code === "P2012";
    }
    __name(qm, "qm");
    function Nl(t) {
      if (t.kind === "Union") return { kind: "Union", errors: t.errors.map(Nl) };
      if (Array.isArray(t.selectionPath)) {
        let [, ...e] = t.selectionPath;
        return { ...t, selectionPath: e };
      }
      return t;
    }
    __name(Nl, "Nl");
    function Bm(t) {
      let e = [];
      for (let r = 1; r < t.length; r += 2) e.push(t[r]);
      return e;
    }
    __name(Bm, "Bm");
    u();
    l();
    c();
    p();
    d();
    var Io = Bn;
    u();
    l();
    c();
    p();
    d();
    var Fl = Mt(yi());
    u();
    l();
    c();
    p();
    d();
    var re = class extends Error {
      static {
        __name(this, "re");
      }
      constructor(e) {
        super(e + `
Read more at https://pris.ly/d/client-constructor`), this.name = "PrismaClientConstructorValidationError";
      }
      get [Symbol.toStringTag]() {
        return "PrismaClientConstructorValidationError";
      }
    };
    gr(re, "PrismaClientConstructorValidationError");
    var Dl = ["errorFormat", "adapter", "accelerateUrl", "log", "transactionOptions", "omit", "comments", "queryPlanCacheMaxSize", "__internal"];
    var Ml = ["pretty", "colorless", "minimal"];
    var _l = ["info", "query", "warn", "error"];
    var jm = { adapter: /* @__PURE__ */ __name(() => {
    }, "adapter"), accelerateUrl: /* @__PURE__ */ __name((t) => {
      if (t !== void 0) {
        if (typeof t != "string") throw new re(`Invalid value ${JSON.stringify(t)} for "accelerateUrl" provided to PrismaClient constructor.`);
        if (t.trim().length === 0) throw new re('"accelerateUrl" provided to PrismaClient constructor must be a non-empty string.');
      }
    }, "accelerateUrl"), errorFormat: /* @__PURE__ */ __name((t) => {
      if (t) {
        if (typeof t != "string") throw new re(`Invalid value ${JSON.stringify(t)} for "errorFormat" provided to PrismaClient constructor.`);
        if (!Ml.includes(t)) {
          let e = Br(t, Ml);
          throw new re(`Invalid errorFormat ${t} provided to PrismaClient constructor.${e}`);
        }
      }
    }, "errorFormat"), log: /* @__PURE__ */ __name((t) => {
      if (!t) return;
      if (!Array.isArray(t)) throw new re(`Invalid value ${JSON.stringify(t)} for "log" provided to PrismaClient constructor.`);
      function e(r) {
        if (typeof r == "string" && !_l.includes(r)) {
          let n = Br(r, _l);
          throw new re(`Invalid log level "${r}" provided to PrismaClient constructor.${n}`);
        }
      }
      __name(e, "e");
      for (let r of t) {
        e(r);
        let n = { level: e, emit: /* @__PURE__ */ __name((i) => {
          let o = ["stdout", "event"];
          if (!o.includes(i)) {
            let s = Br(i, o);
            throw new re(`Invalid value ${JSON.stringify(i)} for "emit" in logLevel provided to PrismaClient constructor.${s}`);
          }
        }, "emit") };
        if (r && typeof r == "object") for (let [i, o] of Object.entries(r)) if (n[i]) n[i](o);
        else throw new re(`Invalid property ${i} for "log" provided to PrismaClient constructor`);
      }
    }, "log"), transactionOptions: /* @__PURE__ */ __name((t) => {
      if (!t) return;
      let e = t.maxWait;
      if (e != null && e <= 0) throw new re(`Invalid value ${e} for maxWait in "transactionOptions" provided to PrismaClient constructor. maxWait needs to be greater than 0`);
      let r = t.timeout;
      if (r != null && r <= 0) throw new re(`Invalid value ${r} for timeout in "transactionOptions" provided to PrismaClient constructor. timeout needs to be greater than 0`);
    }, "transactionOptions"), omit: /* @__PURE__ */ __name((t, e) => {
      if (typeof t != "object") throw new re('"omit" option is expected to be an object.');
      if (t === null) throw new re('"omit" option can not be `null`');
      let r = [];
      for (let [n, i] of Object.entries(t)) {
        let o = Gm(n, e.runtimeDataModel);
        if (!o) {
          r.push({ kind: "UnknownModel", modelKey: n });
          continue;
        }
        for (let [s, a] of Object.entries(i)) {
          let m = o.fields.find((h) => h.name === s);
          if (!m) {
            r.push({ kind: "UnknownField", modelKey: n, fieldName: s });
            continue;
          }
          if (m.relationName) {
            r.push({ kind: "RelationInOmit", modelKey: n, fieldName: s });
            continue;
          }
          typeof a != "boolean" && r.push({ kind: "InvalidFieldValue", modelKey: n, fieldName: s });
        }
      }
      if (r.length > 0) throw new re(Hm(t, r));
    }, "omit"), queryPlanCacheMaxSize: /* @__PURE__ */ __name((t) => {
      if (t !== void 0) {
        if (typeof t != "number") throw new re(`Invalid value ${JSON.stringify(t)} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Expected a number.`);
        if (!Number.isInteger(t)) throw new re(`Invalid value ${t} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Expected an integer.`);
        if (t < 0) throw new re(`Invalid value ${t} for "queryPlanCacheMaxSize" provided to PrismaClient constructor. Cache size needs to be greater or equal to 0.`);
      }
    }, "queryPlanCacheMaxSize"), comments: /* @__PURE__ */ __name((t) => {
      if (t !== void 0) {
        if (!Array.isArray(t)) throw new re(`Invalid value ${JSON.stringify(t)} for "comments" provided to PrismaClient constructor. Expected an array of SQL commenter plugins.`);
        for (let e = 0; e < t.length; e++) if (typeof t[e] != "function") throw new re(`Invalid value at index ${e} for "comments" provided to PrismaClient constructor. Each plugin must be a function.`);
      }
    }, "comments"), __internal: /* @__PURE__ */ __name((t) => {
      if (!t) return;
      let e = ["debug", "engine", "configOverride"];
      if (typeof t != "object") throw new re(`Invalid value ${JSON.stringify(t)} for "__internal" to PrismaClient constructor`);
      for (let [r] of Object.entries(t)) if (!e.includes(r)) {
        let n = Br(r, e);
        throw new re(`Invalid property ${JSON.stringify(r)} for "__internal" provided to PrismaClient constructor.${n}`);
      }
    }, "__internal") };
    function Qm(t) {
      let e = t.adapter !== void 0, r = t.accelerateUrl !== void 0;
      if (e && r) throw new re('The "adapter" and "accelerateUrl" options are mutually exclusive. Please provide only one of them.');
      if (!e && !r) throw new re(`PrismaClient requires a driver adapter to connect to your database, but none was provided.

Pass a driver adapter to the PrismaClient constructor, for example:

  import { PrismaPg } from '@prisma/adapter-pg'
  import { PrismaClient } from './generated/prisma/client'

  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
  const prisma = new PrismaClient({ adapter })

Learn more about driver adapters: https://pris.ly/d/driver-adapters

If you use Prisma Accelerate instead of connecting to your database directly, pass \`accelerateUrl\` to the PrismaClient constructor instead of \`adapter\`.`);
    }
    __name(Qm, "Qm");
    function $l(t, e) {
      for (let [r, n] of Object.entries(t)) {
        if (!Dl.includes(r)) {
          let i = Br(r, Dl);
          throw new re(`Unknown property ${r} provided to PrismaClient constructor.${i}`);
        }
        jm[r](n, e);
      }
      Qm(t);
    }
    __name($l, "$l");
    function Br(t, e) {
      if (e.length === 0 || typeof t != "string") return "";
      let r = Jm(t, e);
      return r ? ` Did you mean "${r}"?` : "";
    }
    __name(Br, "Br");
    function Jm(t, e) {
      if (e.length === 0) return null;
      let r = e.map((i) => ({ value: i, distance: (0, Fl.default)(t, i) }));
      r.sort((i, o) => i.distance < o.distance ? -1 : 1);
      let n = r[0];
      return n.distance < 3 ? n.value : null;
    }
    __name(Jm, "Jm");
    function Gm(t, e) {
      return Ll(e.models, t) ?? Ll(e.types, t);
    }
    __name(Gm, "Gm");
    function Ll(t, e) {
      let r = Object.keys(t).find((n) => ct(n) === e);
      if (r) return t[r];
    }
    __name(Ll, "Ll");
    function Hm(t, e) {
      let r = Wt(t);
      for (let o of e) switch (o.kind) {
        case "UnknownModel":
          r.arguments.getField(o.modelKey)?.markAsError(), r.addErrorMessage(() => `Unknown model name: ${o.modelKey}.`);
          break;
        case "UnknownField":
          r.arguments.getDeepField([o.modelKey, o.fieldName])?.markAsError(), r.addErrorMessage(() => `Model "${o.modelKey}" does not have a field named "${o.fieldName}".`);
          break;
        case "RelationInOmit":
          r.arguments.getDeepField([o.modelKey, o.fieldName])?.markAsError(), r.addErrorMessage(() => 'Relations are already excluded by default and can not be specified in "omit".');
          break;
        case "InvalidFieldValue":
          r.arguments.getDeepFieldValue([o.modelKey, o.fieldName])?.markAsError(), r.addErrorMessage(() => "Omit field option value must be a boolean.");
          break;
      }
      let { message: n, args: i } = ln(r, "colorless");
      return `Error validating "omit" option:

${i}

${n}`;
    }
    __name(Hm, "Hm");
    u();
    l();
    c();
    p();
    d();
    var Ul = require_dist();
    function Vl(t) {
      return t.length === 0 ? Promise.resolve([]) : new Promise((e, r) => {
        let n = new Array(t.length), i = null, o = false, s = 0, a = /* @__PURE__ */ __name(() => {
          o || (s++, s === t.length && (o = true, i ? r(i) : e(n)));
        }, "a"), m = /* @__PURE__ */ __name((h) => {
          o || (o = true, r(h));
        }, "m");
        for (let h = 0; h < t.length; h++) t[h].then((E) => {
          n[h] = E, a();
        }, (E) => {
          if (!(0, Ul.hasBatchIndex)(E)) {
            m(E);
            return;
          }
          E.batchRequestIdx === h ? m(E) : (i || (i = E), a());
        });
      });
    }
    __name(Vl, "Vl");
    var or = ye("prisma:client");
    typeof globalThis == "object" && (globalThis.NODE_CLIENT = true);
    var zm = { requestArgsToMiddlewareArgs: /* @__PURE__ */ __name((t) => t, "requestArgsToMiddlewareArgs"), middlewareArgsToRequestArgs: /* @__PURE__ */ __name((t) => t, "middlewareArgsToRequestArgs") };
    var Ql = /* @__PURE__ */ Symbol.for("prisma.client.transaction.scope_context");
    function ql(t) {
      let r = t[Ql];
      if (r === void 0) return { kind: "top-level" };
      if (Wm(r)) return r;
      throw new Error("Internal error: inconsistent transaction scope context.");
    }
    __name(ql, "ql");
    function Wm(t) {
      if (typeof t != "object" || t === null) return false;
      let e = t;
      return e.kind === "nested" && typeof e.txId == "string" && typeof e.scopeId == "string" && Km(e.scopeState);
    }
    __name(Wm, "Wm");
    function Km(t) {
      return typeof t != "object" || t === null ? false : Array.isArray(t.stack);
    }
    __name(Km, "Km");
    function Xm() {
      return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
    __name(Xm, "Xm");
    var Zm = { id: 0, nextId() {
      return ++this.id;
    } };
    function Jl(t) {
      class e {
        static {
          __name(this, "e");
        }
        _originalClient = this;
        _runtimeDataModel;
        _requestHandler;
        _connectionPromise;
        _disconnectionPromise;
        _engineConfig;
        _accelerateEngineConfig;
        _clientVersion;
        _errorFormat;
        _tracingHelper;
        _previewFeatures;
        _activeProvider;
        _globalOmit;
        _extensions;
        _engine;
        _appliedParent;
        _createPrismaPromise = vo();
        constructor(n) {
          if (!n) throw new K.PrismaClientInitializationError(`PrismaClient was instantiated without any options. A driver adapter is required to connect to your database.

Pass a driver adapter to the PrismaClient constructor, for example:

  import { PrismaPg } from '@prisma/adapter-pg'
  import { PrismaClient } from './generated/prisma/client'

  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
  const prisma = new PrismaClient({ adapter })

Learn more about driver adapters: https://pris.ly/d/driver-adapters

If you use Prisma Accelerate instead of connecting to your database directly, pass \`accelerateUrl\` to the PrismaClient constructor instead of \`adapter\`.`, Io);
          t = n.__internal?.configOverride?.(t) ?? t, $l(n, t);
          let i = new yn().on("error", () => {
          });
          this._extensions = Kt.empty(), this._previewFeatures = t.previewFeatures, this._clientVersion = t.clientVersion ?? Io, this._activeProvider = t.activeProvider, this._globalOmit = n?.omit, this._tracingHelper = Sl();
          let o;
          if (n.adapter) {
            o = n.adapter;
            let s = t.activeProvider === "postgresql" || t.activeProvider === "cockroachdb" ? "postgres" : t.activeProvider;
            if (o.provider !== s) throw new K.PrismaClientInitializationError(`The Driver Adapter \`${o.adapterName}\`, based on \`${o.provider}\`, is not compatible with the provider \`${s}\` specified in the Prisma schema.`, this._clientVersion);
          }
          try {
            let s = n ?? {}, m = (s.__internal ?? {}).debug === true;
            if (m && ye.enable("prisma:client"), s.errorFormat ? this._errorFormat = s.errorFormat : b.env.NODE_ENV === "production" ? this._errorFormat = "minimal" : b.env.NO_COLOR ? this._errorFormat = "colorless" : this._errorFormat = "colorless", this._runtimeDataModel = t.runtimeDataModel, this._engineConfig = { enableDebugLogs: m, logLevel: s.log && Rl(s.log), logQueries: s.log && !!(typeof s.log == "string" ? s.log === "query" : s.log.find((h) => typeof h == "string" ? h === "query" : h.level === "query")), compilerWasm: t.compilerWasm, clientVersion: t.clientVersion, previewFeatures: this._previewFeatures, activeProvider: t.activeProvider, inlineSchema: t.inlineSchema, tracingHelper: this._tracingHelper, transactionOptions: { maxWait: s.transactionOptions?.maxWait ?? 2e3, timeout: s.transactionOptions?.timeout ?? 5e3, isolationLevel: s.transactionOptions?.isolationLevel }, logEmitter: i, adapter: o, accelerateUrl: s.accelerateUrl, sqlCommenters: s.comments, parameterizationSchema: t.parameterizationSchema, runtimeDataModel: t.runtimeDataModel, queryPlanCacheMaxSize: n.queryPlanCacheMaxSize }, this._accelerateEngineConfig = Object.create(this._engineConfig), this._accelerateEngineConfig.accelerateUtils = { resolveDatasourceUrl: /* @__PURE__ */ __name(() => {
              if (s.accelerateUrl) return s.accelerateUrl;
              throw new K.PrismaClientInitializationError(`\`accelerateUrl\` is required when using \`@prisma/extension-accelerate\`:

new PrismaClient({
  accelerateUrl: "prisma://...",
}).$extends(withAccelerate())
`, t.clientVersion);
            }, "resolveDatasourceUrl") }, or("clientVersion", t.clientVersion), this._engine = cl(this._engineConfig), this._requestHandler = new Yn(this, i), s.log) for (let h of s.log) {
              let E = typeof h == "string" ? h : h.emit === "stdout" ? h.level : null;
              E && this.$on(E, (N) => {
                fr.log(`${fr.tags[E] ?? ""}`, N.message || N.query);
              });
            }
          } catch (s) {
            throw s.clientVersion = this._clientVersion, s;
          }
          return this._appliedParent = Sr(this);
        }
        get [Symbol.toStringTag]() {
          return "PrismaClient";
        }
        $on(n, i) {
          return n === "beforeExit" ? this._engine.onBeforeExit(i) : n && this._engineConfig.logEmitter.on(n, i), this;
        }
        $connect() {
          try {
            return this._engine.start();
          } catch (n) {
            throw n.clientVersion = this._clientVersion, n;
          }
        }
        async $disconnect() {
          try {
            await this._engine.stop();
          } catch (n) {
            throw n.clientVersion = this._clientVersion, n;
          } finally {
            os();
          }
        }
        $executeRawInternal(n, i, o, s) {
          let a = this._activeProvider;
          return this._request({ action: "executeRaw", args: o, transaction: n, clientMethod: i, argsMapper: To({ clientMethod: i, activeProvider: a, clientVersion: this._clientVersion }), callsite: dt(this._errorFormat), dataPath: [], middlewareArgsMapper: s });
        }
        $executeRaw(n, ...i) {
          return this._createPrismaPromise((o) => {
            if (n.raw !== void 0 || n.sql !== void 0) {
              let [s, a] = Bl(n, i);
              return Po(this._activeProvider, s.text, s.values, Array.isArray(n) ? "prisma.$executeRaw`<SQL>`" : "prisma.$executeRaw(sql`<SQL>`)"), this.$executeRawInternal(o, "$executeRaw", s, a);
            }
            throw new K.PrismaClientValidationError("`$executeRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#executeraw\n", { clientVersion: this._clientVersion });
          });
        }
        $executeRawUnsafe(n, ...i) {
          return this._createPrismaPromise((o) => (Po(this._activeProvider, n, i, "prisma.$executeRawUnsafe(<SQL>, [...values])"), this.$executeRawInternal(o, "$executeRawUnsafe", [n, ...i])));
        }
        $runCommandRaw(n) {
          if (t.activeProvider !== "mongodb") throw new K.PrismaClientValidationError(`The ${t.activeProvider} provider does not support $runCommandRaw. Use the mongodb provider.`, { clientVersion: this._clientVersion });
          return this._createPrismaPromise((i) => this._request({ args: n, clientMethod: "$runCommandRaw", dataPath: [], action: "runCommandRaw", argsMapper: pl, callsite: dt(this._errorFormat), transaction: i }));
        }
        async $queryRawInternal(n, i, o, s) {
          let a = this._activeProvider;
          return this._request({ action: "queryRaw", args: o, transaction: n, clientMethod: i, argsMapper: To({ clientMethod: i, activeProvider: a, clientVersion: this._clientVersion }), callsite: dt(this._errorFormat), dataPath: [], middlewareArgsMapper: s });
        }
        $queryRaw(n, ...i) {
          return this._createPrismaPromise((o) => {
            if (n.raw !== void 0 || n.sql !== void 0) return this.$queryRawInternal(o, "$queryRaw", ...Bl(n, i));
            throw new K.PrismaClientValidationError("`$queryRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#queryraw\n", { clientVersion: this._clientVersion });
          });
        }
        $queryRawTyped(n) {
          return this._createPrismaPromise((i) => {
            if (!this._hasPreviewFlag("typedSql")) throw new K.PrismaClientValidationError("`typedSql` preview feature must be enabled in order to access $queryRawTyped API", { clientVersion: this._clientVersion });
            return this.$queryRawInternal(i, "$queryRawTyped", n);
          });
        }
        $queryRawUnsafe(n, ...i) {
          return this._createPrismaPromise((o) => this.$queryRawInternal(o, "$queryRawUnsafe", [n, ...i]));
        }
        _transactionWithArray({ promises: n, options: i }) {
          let o = Zm.nextId(), s = Al(n.length), a = n.map((m, h) => {
            if (m?.[Symbol.toStringTag] !== "PrismaPromise") throw new Error("All elements of the array need to be Prisma Client promises. Hint: Please make sure you are not awaiting the Prisma client calls you intended to pass in the $transaction function.");
            let E = i?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel, N = { kind: "batch", id: o, index: h, isolationLevel: E, maxWait: i?.maxWait ?? this._engineConfig.transactionOptions.maxWait, timeout: i?.timeout ?? this._engineConfig.transactionOptions.timeout, lock: s };
            return m.requestTransaction?.(N) ?? m;
          });
          return Vl(a);
        }
        async _transactionWithCallback({ callback: n, options: i = {} }) {
          let o = ql(this), s = o.kind === "nested", a = s ? o.scopeState : { stack: [] }, m = a.stack, h = Xm();
          if (s && m.at(-1) !== o.scopeId) throw new Error("Concurrent nested transactions are not supported");
          m.push(h);
          let E = { traceparent: this._tracingHelper.getTraceParent() }, N = { maxWait: i?.maxWait ?? this._engineConfig.transactionOptions.maxWait, timeout: i?.timeout ?? this._engineConfig.transactionOptions.timeout, isolationLevel: i?.isolationLevel ?? this._engineConfig.transactionOptions.isolationLevel, newTxId: s ? o.txId : void 0 }, $;
          try {
            $ = await this._engine.transaction("start", E, N);
          } catch (B) {
            throw m.at(-1) === h && m.pop(), B;
          }
          let U;
          try {
            let B = { kind: "itx", ...$ };
            if (U = await n(this._createItxClient(B, h, a)), s) {
              if (m.at(-1) !== h) throw new Error("Nested transactions must be closed in reverse order of creation.");
            } else if (m.length !== 1) throw new Error("Cannot close transaction while a nested transaction is still active.");
            await this._engine.transaction("commit", E, $);
          } catch (B) {
            let J = m.at(-1) !== h ? Math.max(1, m.length) : 1;
            for (let Z = 0; Z < J; Z++) await this._engine.transaction("rollback", E, $).catch((L) => {
              or("rollback attempt %d/%d failed: %O", Z + 1, J, L);
            });
            throw B;
          } finally {
            m.at(-1) === h ? m.pop() : m.length = 0;
          }
          return U;
        }
        _createItxClient(n, i, o) {
          let s = { kind: "nested", txId: n.id, scopeId: i, scopeState: o };
          return Qe(Sr(Qe(da(this), [Ce("_appliedParent", () => this._appliedParent._createItxClient(n, i, o)), Ce("_createPrismaPromise", () => vo(n)), Ce(Ql, () => s)])), [Xt(ya)]);
        }
        $transaction(n, i) {
          let o;
          typeof n == "function" ? this._engineConfig.adapter?.adapterName === "@prisma/adapter-d1" ? o = /* @__PURE__ */ __name(() => {
            throw new Error("Cloudflare D1 does not support interactive transactions. We recommend you to refactor your queries with that limitation in mind, and use batch transactions with `prisma.$transactions([])` where applicable.");
          }, "o") : t.activeProvider === "mongodb" && ql(this).kind === "nested" ? o = /* @__PURE__ */ __name(() => {
            throw new K.PrismaClientValidationError(`The ${t.activeProvider} provider does not support nested transactions`, { clientVersion: this._clientVersion });
          }, "o") : o = /* @__PURE__ */ __name(() => this._transactionWithCallback({ callback: n, options: i }), "o") : o = /* @__PURE__ */ __name(() => this._transactionWithArray({ promises: n, options: i }), "o");
          let s = { name: "transaction", attributes: { method: "$transaction" } };
          return this._tracingHelper.runInChildSpan(s, o);
        }
        _request(n) {
          n.otelParentCtx = this._tracingHelper.getActiveContext();
          let i = n.middlewareArgsMapper ?? zm, o = { args: i.requestArgsToMiddlewareArgs(n.args), dataPath: n.dataPath, runInTransaction: !!n.transaction, action: n.action, model: n.model }, s = { operation: { name: "operation", attributes: { method: o.action, model: o.model, name: o.model ? `${o.model}.${o.action}` : o.action } } }, a = /* @__PURE__ */ __name(async (m) => {
            let { runInTransaction: h, args: E, ...N } = m, $ = { ...n, ...N };
            E && ($.args = i.middlewareArgsToRequestArgs(E)), n.transaction !== void 0 && h === false && delete $.transaction;
            let U = await Ea(this, $);
            if (!$.model) return U;
            let B = Aa({ dataPath: $.dataPath, modelName: $.model, args: $.args, runtimeDataModel: this._runtimeDataModel });
            return ha({ result: U, modelName: B.modelName, args: B.args, extensions: this._extensions, runtimeDataModel: this._runtimeDataModel, globalOmit: this._globalOmit });
          }, "a");
          return this._tracingHelper.runInChildSpan(s.operation, () => a(o));
        }
        async _executeRequest({ args: n, clientMethod: i, dataPath: o, callsite: s, action: a, model: m, argsMapper: h, transaction: E, unpacker: N, otelParentCtx: $, customDataProxyFetch: U }) {
          try {
            n = h ? h(n) : n;
            let B = { name: "serialize" }, q = this._tracingHelper.runInChildSpan(B, () => fn({ modelName: m, runtimeDataModel: this._runtimeDataModel, action: a, args: n, clientMethod: i, callsite: s, extensions: this._extensions, errorFormat: this._errorFormat, clientVersion: this._clientVersion, previewFeatures: this._previewFeatures, globalOmit: this._globalOmit }));
            return ye.enabled("prisma:client") && (or("Prisma Client call:"), or(`prisma.${i}(${ra(n)})`), or("Generated request:"), or(JSON.stringify(q, null, 2) + `
`)), E?.kind === "batch" && await E.lock, this._requestHandler.request({ protocolQuery: q, modelName: m, action: a, clientMethod: i, dataPath: o, callsite: s, args: n, extensions: this._extensions, transaction: E, unpacker: N, otelParentCtx: $, otelChildCtx: this._tracingHelper.getActiveContext(), globalOmit: this._globalOmit, customDataProxyFetch: U });
          } catch (B) {
            throw B.clientVersion = this._clientVersion, B;
          }
        }
        _hasPreviewFlag(n) {
          return !!this._engineConfig.previewFeatures?.includes(n);
        }
        $extends = ma;
      }
      return e;
    }
    __name(Jl, "Jl");
    function Bl(t, e) {
      return Ym(t) ? [new jl.Sql(t, e), bl] : [t, xl];
    }
    __name(Bl, "Bl");
    function Ym(t) {
      return Array.isArray(t) && Array.isArray(t.raw);
    }
    __name(Ym, "Ym");
    u();
    l();
    c();
    p();
    d();
    var ef = /* @__PURE__ */ new Set(["toJSON", "$$typeof", "asymmetricMatch", Symbol.iterator, Symbol.toStringTag, Symbol.isConcatSpreadable, Symbol.toPrimitive]);
    function Gl(t) {
      return new Proxy(t, { get(e, r) {
        if (r in e) return e[r];
        if (!ef.has(r)) throw new TypeError(`Invalid enum value: ${String(r)}`);
      } });
    }
    __name(Gl, "Gl");
    u();
    l();
    c();
    p();
    d();
    var tf = /* @__PURE__ */ __name(() => globalThis.process?.release?.name === "node", "tf");
    var rf = /* @__PURE__ */ __name(() => !!globalThis.Bun || !!globalThis.process?.versions?.bun, "rf");
    var nf = /* @__PURE__ */ __name(() => !!globalThis.Deno, "nf");
    var of = /* @__PURE__ */ __name(() => typeof globalThis.Netlify == "object", "of");
    var sf = /* @__PURE__ */ __name(() => typeof globalThis.EdgeRuntime == "object", "sf");
    var af = /* @__PURE__ */ __name(() => globalThis.navigator?.userAgent === "Cloudflare-Workers", "af");
    function uf() {
      return [[of, "netlify"], [sf, "edge-light"], [af, "workerd"], [nf, "deno"], [rf, "bun"], [tf, "node"]].flatMap((r) => r[0]() ? [r[1]] : []).at(0) ?? "";
    }
    __name(uf, "uf");
    var lf = { node: "Node.js", workerd: "Cloudflare Workers", deno: "Deno and Deno Deploy", netlify: "Netlify Edge Functions", "edge-light": "Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)" };
    function Hl() {
      let t = uf();
      return { id: t, prettyName: lf[t] || t, isEdge: ["workerd", "deno", "netlify", "edge-light"].includes(t) };
    }
    __name(Hl, "Hl");
    var K = require_dist();
    var it = require_dist();
    var Ee = require_dist();
    var zl = require_dist();
  }
});

// node_modules/.prisma/client/query_compiler_fast_bg.js
var require_query_compiler_fast_bg = __commonJS({
  "node_modules/.prisma/client/query_compiler_fast_bg.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var h = Object.defineProperty;
    var T = Object.getOwnPropertyDescriptor;
    var M = Object.getOwnPropertyNames;
    var j = Object.prototype.hasOwnProperty;
    var D = /* @__PURE__ */ __name((e, t) => {
      for (var n in t) h(e, n, { get: t[n], enumerable: true });
    }, "D");
    var O = /* @__PURE__ */ __name((e, t, n, _) => {
      if (t && typeof t == "object" || typeof t == "function") for (let r of M(t)) !j.call(e, r) && r !== n && h(e, r, { get: /* @__PURE__ */ __name(() => t[r], "get"), enumerable: !(_ = T(t, r)) || _.enumerable });
      return e;
    }, "O");
    var B = /* @__PURE__ */ __name((e) => O(h({}, "__esModule", { value: true }), e), "B");
    var xe = {};
    D(xe, { QueryCompiler: /* @__PURE__ */ __name(() => F, "QueryCompiler"), __wbg_Error_e83987f665cf5504: /* @__PURE__ */ __name(() => q, "__wbg_Error_e83987f665cf5504"), __wbg_Number_bb48ca12f395cd08: /* @__PURE__ */ __name(() => C, "__wbg_Number_bb48ca12f395cd08"), __wbg_String_8f0eb39a4a4c2f66: /* @__PURE__ */ __name(() => k, "__wbg_String_8f0eb39a4a4c2f66"), __wbg___wbindgen_boolean_get_6d5a1ee65bab5f68: /* @__PURE__ */ __name(() => W, "__wbg___wbindgen_boolean_get_6d5a1ee65bab5f68"), __wbg___wbindgen_debug_string_df47ffb5e35e6763: /* @__PURE__ */ __name(() => V, "__wbg___wbindgen_debug_string_df47ffb5e35e6763"), __wbg___wbindgen_in_bb933bd9e1b3bc0f: /* @__PURE__ */ __name(() => z, "__wbg___wbindgen_in_bb933bd9e1b3bc0f"), __wbg___wbindgen_is_object_c818261d21f283a4: /* @__PURE__ */ __name(() => L, "__wbg___wbindgen_is_object_c818261d21f283a4"), __wbg___wbindgen_is_string_fbb76cb2940daafd: /* @__PURE__ */ __name(() => P, "__wbg___wbindgen_is_string_fbb76cb2940daafd"), __wbg___wbindgen_is_undefined_2d472862bd29a478: /* @__PURE__ */ __name(() => Q, "__wbg___wbindgen_is_undefined_2d472862bd29a478"), __wbg___wbindgen_jsval_loose_eq_b664b38a2f582147: /* @__PURE__ */ __name(() => Y, "__wbg___wbindgen_jsval_loose_eq_b664b38a2f582147"), __wbg___wbindgen_number_get_a20bf9b85341449d: /* @__PURE__ */ __name(() => G, "__wbg___wbindgen_number_get_a20bf9b85341449d"), __wbg___wbindgen_string_get_e4f06c90489ad01b: /* @__PURE__ */ __name(() => J, "__wbg___wbindgen_string_get_e4f06c90489ad01b"), __wbg___wbindgen_throw_b855445ff6a94295: /* @__PURE__ */ __name(() => X, "__wbg___wbindgen_throw_b855445ff6a94295"), __wbg_entries_e171b586f8f6bdbf: /* @__PURE__ */ __name(() => H, "__wbg_entries_e171b586f8f6bdbf"), __wbg_getTime_14776bfb48a1bff9: /* @__PURE__ */ __name(() => K, "__wbg_getTime_14776bfb48a1bff9"), __wbg_get_7bed016f185add81: /* @__PURE__ */ __name(() => Z, "__wbg_get_7bed016f185add81"), __wbg_get_with_ref_key_1dc361bd10053bfe: /* @__PURE__ */ __name(() => v, "__wbg_get_with_ref_key_1dc361bd10053bfe"), __wbg_instanceof_ArrayBuffer_70beb1189ca63b38: /* @__PURE__ */ __name(() => ee, "__wbg_instanceof_ArrayBuffer_70beb1189ca63b38"), __wbg_instanceof_Uint8Array_20c8e73002f7af98: /* @__PURE__ */ __name(() => te, "__wbg_instanceof_Uint8Array_20c8e73002f7af98"), __wbg_isSafeInteger_d216eda7911dde36: /* @__PURE__ */ __name(() => ne, "__wbg_isSafeInteger_d216eda7911dde36"), __wbg_length_69bca3cb64fc8748: /* @__PURE__ */ __name(() => re, "__wbg_length_69bca3cb64fc8748"), __wbg_length_cdd215e10d9dd507: /* @__PURE__ */ __name(() => _e, "__wbg_length_cdd215e10d9dd507"), __wbg_new_0_f9740686d739025c: /* @__PURE__ */ __name(() => oe, "__wbg_new_0_f9740686d739025c"), __wbg_new_1acc0b6eea89d040: /* @__PURE__ */ __name(() => ce, "__wbg_new_1acc0b6eea89d040"), __wbg_new_5a79be3ab53b8aa5: /* @__PURE__ */ __name(() => ie, "__wbg_new_5a79be3ab53b8aa5"), __wbg_new_68651c719dcda04e: /* @__PURE__ */ __name(() => se, "__wbg_new_68651c719dcda04e"), __wbg_new_e17d9f43105b08be: /* @__PURE__ */ __name(() => ue, "__wbg_new_e17d9f43105b08be"), __wbg_prototypesetcall_2a6620b6922694b2: /* @__PURE__ */ __name(() => fe, "__wbg_prototypesetcall_2a6620b6922694b2"), __wbg_set_3f1d0b984ed272ed: /* @__PURE__ */ __name(() => be, "__wbg_set_3f1d0b984ed272ed"), __wbg_set_907fb406c34a251d: /* @__PURE__ */ __name(() => de, "__wbg_set_907fb406c34a251d"), __wbg_set_c213c871859d6500: /* @__PURE__ */ __name(() => ae, "__wbg_set_c213c871859d6500"), __wbg_set_message_82ae475bb413aa5c: /* @__PURE__ */ __name(() => ge, "__wbg_set_message_82ae475bb413aa5c"), __wbg_set_wasm: /* @__PURE__ */ __name(() => N, "__wbg_set_wasm"), __wbindgen_cast_2241b6af4c4b2941: /* @__PURE__ */ __name(() => le, "__wbindgen_cast_2241b6af4c4b2941"), __wbindgen_cast_4625c577ab2ec9ee: /* @__PURE__ */ __name(() => we, "__wbindgen_cast_4625c577ab2ec9ee"), __wbindgen_cast_9ae0607507abb057: /* @__PURE__ */ __name(() => pe, "__wbindgen_cast_9ae0607507abb057"), __wbindgen_cast_d6cd19b81560fd6e: /* @__PURE__ */ __name(() => ye, "__wbindgen_cast_d6cd19b81560fd6e"), __wbindgen_init_externref_table: /* @__PURE__ */ __name(() => me, "__wbindgen_init_externref_table") });
    module.exports = B(xe);
    var A = /* @__PURE__ */ __name(() => {
    }, "A");
    A.prototype = A;
    var o;
    function N(e) {
      o = e;
    }
    __name(N, "N");
    var p = null;
    function a() {
      return (p === null || p.byteLength === 0) && (p = new Uint8Array(o.memory.buffer)), p;
    }
    __name(a, "a");
    var y = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    y.decode();
    var U = 2146435072;
    var S = 0;
    function R(e, t) {
      return S += t, S >= U && (y = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }), y.decode(), S = t), y.decode(a().subarray(e, e + t));
    }
    __name(R, "R");
    function m(e, t) {
      return e = e >>> 0, R(e, t);
    }
    __name(m, "m");
    var f = 0;
    var g = new TextEncoder();
    "encodeInto" in g || (g.encodeInto = function(e, t) {
      const n = g.encode(e);
      return t.set(n), { read: e.length, written: n.length };
    });
    function l(e, t, n) {
      if (n === void 0) {
        const i = g.encode(e), d = t(i.length, 1) >>> 0;
        return a().subarray(d, d + i.length).set(i), f = i.length, d;
      }
      let _ = e.length, r = t(_, 1) >>> 0;
      const s = a();
      let c = 0;
      for (; c < _; c++) {
        const i = e.charCodeAt(c);
        if (i > 127) break;
        s[r + c] = i;
      }
      if (c !== _) {
        c !== 0 && (e = e.slice(c)), r = n(r, _, _ = c + e.length * 3, 1) >>> 0;
        const i = a().subarray(r + c, r + _), d = g.encodeInto(e, i);
        c += d.written, r = n(r, _, c, 1) >>> 0;
      }
      return f = c, r;
    }
    __name(l, "l");
    var b = null;
    function u() {
      return (b === null || b.buffer.detached === true || b.buffer.detached === void 0 && b.buffer !== o.memory.buffer) && (b = new DataView(o.memory.buffer)), b;
    }
    __name(u, "u");
    function x(e) {
      return e == null;
    }
    __name(x, "x");
    function I(e) {
      const t = typeof e;
      if (t == "number" || t == "boolean" || e == null) return `${e}`;
      if (t == "string") return `"${e}"`;
      if (t == "symbol") {
        const r = e.description;
        return r == null ? "Symbol" : `Symbol(${r})`;
      }
      if (t == "function") {
        const r = e.name;
        return typeof r == "string" && r.length > 0 ? `Function(${r})` : "Function";
      }
      if (Array.isArray(e)) {
        const r = e.length;
        let s = "[";
        r > 0 && (s += I(e[0]));
        for (let c = 1; c < r; c++) s += ", " + I(e[c]);
        return s += "]", s;
      }
      const n = /\[object ([^\]]+)\]/.exec(toString.call(e));
      let _;
      if (n && n.length > 1) _ = n[1];
      else return toString.call(e);
      if (_ == "Object") try {
        return "Object(" + JSON.stringify(e) + ")";
      } catch {
        return "Object";
      }
      return e instanceof Error ? `${e.name}: ${e.message}
${e.stack}` : _;
    }
    __name(I, "I");
    function $(e, t) {
      return e = e >>> 0, a().subarray(e / 1, e / 1 + t);
    }
    __name($, "$");
    function w(e) {
      const t = o.__wbindgen_externrefs.get(e);
      return o.__externref_table_dealloc(e), t;
    }
    __name(w, "w");
    var E = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
    }, "register"), unregister: /* @__PURE__ */ __name(() => {
    }, "unregister") } : new FinalizationRegistry((e) => o.__wbg_querycompiler_free(e >>> 0, 1));
    var F = class {
      static {
        __name(this, "F");
      }
      __destroy_into_raw() {
        const t = this.__wbg_ptr;
        return this.__wbg_ptr = 0, E.unregister(this), t;
      }
      free() {
        const t = this.__destroy_into_raw();
        o.__wbg_querycompiler_free(t, 0);
      }
      compileBatch(t) {
        const n = l(t, o.__wbindgen_malloc, o.__wbindgen_realloc), _ = f, r = o.querycompiler_compileBatch(this.__wbg_ptr, n, _);
        if (r[2]) throw w(r[1]);
        return w(r[0]);
      }
      constructor(t) {
        const n = o.querycompiler_new(t);
        if (n[2]) throw w(n[1]);
        return this.__wbg_ptr = n[0] >>> 0, E.register(this, this.__wbg_ptr, this), this;
      }
      compile(t) {
        const n = l(t, o.__wbindgen_malloc, o.__wbindgen_realloc), _ = f, r = o.querycompiler_compile(this.__wbg_ptr, n, _);
        if (r[2]) throw w(r[1]);
        return w(r[0]);
      }
    };
    Symbol.dispose && (F.prototype[Symbol.dispose] = F.prototype.free);
    function q(e, t) {
      return Error(m(e, t));
    }
    __name(q, "q");
    function C(e) {
      return Number(e);
    }
    __name(C, "C");
    function k(e, t) {
      const n = String(t), _ = l(n, o.__wbindgen_malloc, o.__wbindgen_realloc), r = f;
      u().setInt32(e + 4 * 1, r, true), u().setInt32(e + 4 * 0, _, true);
    }
    __name(k, "k");
    function W(e) {
      const t = e, n = typeof t == "boolean" ? t : void 0;
      return x(n) ? 16777215 : n ? 1 : 0;
    }
    __name(W, "W");
    function V(e, t) {
      const n = I(t), _ = l(n, o.__wbindgen_malloc, o.__wbindgen_realloc), r = f;
      u().setInt32(e + 4 * 1, r, true), u().setInt32(e + 4 * 0, _, true);
    }
    __name(V, "V");
    function z(e, t) {
      return e in t;
    }
    __name(z, "z");
    function L(e) {
      const t = e;
      return typeof t == "object" && t !== null;
    }
    __name(L, "L");
    function P(e) {
      return typeof e == "string";
    }
    __name(P, "P");
    function Q(e) {
      return e === void 0;
    }
    __name(Q, "Q");
    function Y(e, t) {
      return e == t;
    }
    __name(Y, "Y");
    function G(e, t) {
      const n = t, _ = typeof n == "number" ? n : void 0;
      u().setFloat64(e + 8 * 1, x(_) ? 0 : _, true), u().setInt32(e + 4 * 0, !x(_), true);
    }
    __name(G, "G");
    function J(e, t) {
      const n = t, _ = typeof n == "string" ? n : void 0;
      var r = x(_) ? 0 : l(_, o.__wbindgen_malloc, o.__wbindgen_realloc), s = f;
      u().setInt32(e + 4 * 1, s, true), u().setInt32(e + 4 * 0, r, true);
    }
    __name(J, "J");
    function X(e, t) {
      throw new Error(m(e, t));
    }
    __name(X, "X");
    function H(e) {
      return Object.entries(e);
    }
    __name(H, "H");
    function K(e) {
      return e.getTime();
    }
    __name(K, "K");
    function Z(e, t) {
      return e[t >>> 0];
    }
    __name(Z, "Z");
    function v(e, t) {
      return e[t];
    }
    __name(v, "v");
    function ee(e) {
      let t;
      try {
        t = e instanceof ArrayBuffer;
      } catch {
        t = false;
      }
      return t;
    }
    __name(ee, "ee");
    function te(e) {
      let t;
      try {
        t = e instanceof Uint8Array;
      } catch {
        t = false;
      }
      return t;
    }
    __name(te, "te");
    function ne(e) {
      return Number.isSafeInteger(e);
    }
    __name(ne, "ne");
    function re(e) {
      return e.length;
    }
    __name(re, "re");
    function _e(e) {
      return e.length;
    }
    __name(_e, "_e");
    function oe() {
      return /* @__PURE__ */ new Date();
    }
    __name(oe, "oe");
    function ce() {
      return new Object();
    }
    __name(ce, "ce");
    function ie(e) {
      return new Uint8Array(e);
    }
    __name(ie, "ie");
    function se() {
      return /* @__PURE__ */ new Map();
    }
    __name(se, "se");
    function ue() {
      return new Array();
    }
    __name(ue, "ue");
    function fe(e, t, n) {
      Uint8Array.prototype.set.call($(e, t), n);
    }
    __name(fe, "fe");
    function be(e, t, n) {
      e[t] = n;
    }
    __name(be, "be");
    function de(e, t, n) {
      return e.set(t, n);
    }
    __name(de, "de");
    function ae(e, t, n) {
      e[t >>> 0] = n;
    }
    __name(ae, "ae");
    function ge(e, t) {
      global.PRISMA_WASM_PANIC_REGISTRY.set_message(m(e, t));
    }
    __name(ge, "ge");
    function le(e, t) {
      return m(e, t);
    }
    __name(le, "le");
    function we(e) {
      return BigInt.asUintN(64, e);
    }
    __name(we, "we");
    function pe(e) {
      return e;
    }
    __name(pe, "pe");
    function ye(e) {
      return e;
    }
    __name(ye, "ye");
    function me() {
      const e = o.__wbindgen_externrefs, t = e.grow(4);
      e.set(0, void 0), e.set(t + 0, void 0), e.set(t + 1, null), e.set(t + 2, true), e.set(t + 3, false);
    }
    __name(me, "me");
  }
});

// node_modules/.prisma/client/wasm-worker-loader.mjs
var wasm_worker_loader_exports = {};
__export(wasm_worker_loader_exports, {
  default: () => wasm_worker_loader_default
});
var wasm_worker_loader_default;
var init_wasm_worker_loader = __esm({
  "node_modules/.prisma/client/wasm-worker-loader.mjs"() {
    init_modules_watch_stub();
    wasm_worker_loader_default = import("./47c63839cce8dbe558e2c9a23ff30ca5f14d73de-query_compiler_fast_bg.wasm");
  }
});

// node_modules/.prisma/client/edge.js
var require_edge = __commonJS({
  "node_modules/.prisma/client/edge.js"(exports) {
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    var {
      PrismaClientKnownRequestError: PrismaClientKnownRequestError2,
      PrismaClientUnknownRequestError: PrismaClientUnknownRequestError2,
      PrismaClientRustPanicError: PrismaClientRustPanicError2,
      PrismaClientInitializationError: PrismaClientInitializationError2,
      PrismaClientValidationError: PrismaClientValidationError2,
      getPrismaClient: getPrismaClient2,
      sqltag: sqltag2,
      empty: empty2,
      join: join2,
      raw: raw2,
      skip: skip2,
      Decimal: Decimal2,
      Debug: Debug2,
      DbNull: DbNull2,
      JsonNull: JsonNull2,
      AnyNull: AnyNull2,
      NullTypes: NullTypes2,
      makeStrictEnum: makeStrictEnum2,
      Extensions: Extensions2,
      warnOnce: warnOnce2,
      defineDmmfProperty: defineDmmfProperty2,
      Public: Public2,
      getRuntime: getRuntime2,
      createParam: createParam2
    } = require_wasm_compiler_edge();
    var Prisma = {};
    exports.Prisma = Prisma;
    exports.$Enums = {};
    Prisma.prismaVersion = {
      client: "7.10.1",
      engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
    };
    Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError2;
    Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError2;
    Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError2;
    Prisma.PrismaClientInitializationError = PrismaClientInitializationError2;
    Prisma.PrismaClientValidationError = PrismaClientValidationError2;
    Prisma.Decimal = Decimal2;
    Prisma.sql = sqltag2;
    Prisma.empty = empty2;
    Prisma.join = join2;
    Prisma.raw = raw2;
    Prisma.validator = Public2.validator;
    Prisma.getExtensionContext = Extensions2.getExtensionContext;
    Prisma.defineExtension = Extensions2.defineExtension;
    Prisma.DbNull = DbNull2;
    Prisma.JsonNull = JsonNull2;
    Prisma.AnyNull = AnyNull2;
    Prisma.NullTypes = NullTypes2;
    exports.Prisma.TransactionIsolationLevel = makeStrictEnum2({
      ReadUncommitted: "ReadUncommitted",
      ReadCommitted: "ReadCommitted",
      RepeatableRead: "RepeatableRead",
      Serializable: "Serializable"
    });
    exports.Prisma.UserScalarFieldEnum = {
      id: "id",
      name: "name",
      email: "email",
      password: "password",
      role: "role",
      createdAt: "createdAt",
      updatedAt: "updatedAt"
    };
    exports.Prisma.ProductScalarFieldEnum = {
      id: "id",
      name: "name",
      description: "description",
      price: "price",
      oldPrice: "oldPrice",
      discount: "discount",
      rating: "rating",
      reviews: "reviews",
      stock: "stock",
      image: "image",
      category: "category",
      categoryId: "categoryId",
      createdAt: "createdAt",
      updatedAt: "updatedAt"
    };
    exports.Prisma.CategoryScalarFieldEnum = {
      id: "id",
      name: "name",
      slug: "slug",
      isActive: "isActive",
      createdAt: "createdAt",
      updatedAt: "updatedAt"
    };
    exports.Prisma.CartScalarFieldEnum = {
      id: "id",
      userId: "userId"
    };
    exports.Prisma.CartItemScalarFieldEnum = {
      id: "id",
      cartId: "cartId",
      productId: "productId",
      quantity: "quantity"
    };
    exports.Prisma.OrderScalarFieldEnum = {
      id: "id",
      userId: "userId",
      status: "status",
      total: "total",
      paymentMethod: "paymentMethod",
      transferAccountSnapshot: "transferAccountSnapshot",
      createdAt: "createdAt",
      updatedAt: "updatedAt"
    };
    exports.Prisma.OrderItemScalarFieldEnum = {
      id: "id",
      orderId: "orderId",
      productId: "productId",
      quantity: "quantity",
      price: "price"
    };
    exports.Prisma.BankAccountScalarFieldEnum = {
      id: "id",
      bankName: "bankName",
      accountHolder: "accountHolder",
      accountNumber: "accountNumber",
      isActive: "isActive",
      createdAt: "createdAt",
      updatedAt: "updatedAt"
    };
    exports.Prisma.SortOrder = {
      asc: "asc",
      desc: "desc"
    };
    exports.Prisma.NullableJsonNullValueInput = {
      DbNull: Prisma.DbNull,
      JsonNull: Prisma.JsonNull
    };
    exports.Prisma.QueryMode = {
      default: "default",
      insensitive: "insensitive"
    };
    exports.Prisma.NullsOrder = {
      first: "first",
      last: "last"
    };
    exports.Prisma.JsonNullValueFilter = {
      DbNull: Prisma.DbNull,
      JsonNull: Prisma.JsonNull,
      AnyNull: Prisma.AnyNull
    };
    exports.UserRole = exports.$Enums.UserRole = {
      CUSTOMER: "CUSTOMER",
      ADMIN: "ADMIN"
    };
    exports.OrderStatus = exports.$Enums.OrderStatus = {
      PENDING: "PENDING",
      PAID: "PAID",
      PROCESSING: "PROCESSING",
      SHIPPED: "SHIPPED",
      COMPLETED: "COMPLETED",
      CANCELLED: "CANCELLED"
    };
    exports.Prisma.ModelName = {
      User: "User",
      Product: "Product",
      Category: "Category",
      Cart: "Cart",
      CartItem: "CartItem",
      Order: "Order",
      OrderItem: "OrderItem",
      BankAccount: "BankAccount"
    };
    var config = {
      "previewFeatures": [],
      "clientVersion": "7.10.1",
      "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
      "activeProvider": "postgresql",
      "inlineSchema": 'generator client {\n  provider = "prisma-client-js"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n\nenum UserRole {\n  CUSTOMER\n  ADMIN\n}\n\nenum OrderStatus {\n  PENDING\n  PAID\n  PROCESSING\n  SHIPPED\n  COMPLETED\n  CANCELLED\n}\n\nmodel User {\n  id        String   @id @default(cuid())\n  name      String\n  email     String   @unique\n  password  String\n  role      UserRole @default(CUSTOMER)\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  cart   Cart?\n  orders Order[]\n}\n\nmodel Product {\n  id          String   @id @default(cuid())\n  name        String   @unique\n  description String\n  price       Decimal  @db.Decimal(12, 2)\n  oldPrice    Decimal? @db.Decimal(12, 2)\n  discount    Int      @default(0)\n  rating      Float    @default(0)\n  reviews     Int      @default(0)\n  stock       Int      @default(0)\n  image       String?\n  category    String?\n  categoryId  String?\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt\n\n  categoryRef Category?   @relation(fields: [categoryId], references: [id], onDelete: Restrict, onUpdate: Cascade)\n  cartItems   CartItem[]\n  orderItems  OrderItem[]\n}\n\nmodel Category {\n  id        String   @id @default(cuid())\n  name      String   @unique\n  slug      String   @unique\n  isActive  Boolean  @default(true)\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n\n  products Product[]\n}\n\nmodel Cart {\n  id     String     @id @default(cuid())\n  userId String     @unique\n  user   User       @relation(fields: [userId], references: [id], onDelete: Cascade)\n  items  CartItem[]\n}\n\nmodel CartItem {\n  id        String @id @default(cuid())\n  cartId    String\n  productId String\n  quantity  Int    @default(1)\n\n  cart    Cart    @relation(fields: [cartId], references: [id], onDelete: Cascade)\n  product Product @relation(fields: [productId], references: [id])\n\n  @@unique([cartId, productId])\n}\n\nmodel Order {\n  id                      String      @id @default(cuid())\n  userId                  String\n  status                  OrderStatus @default(PENDING)\n  total                   Decimal     @db.Decimal(12, 2)\n  paymentMethod           String?\n  transferAccountSnapshot Json?\n  createdAt               DateTime    @default(now())\n  updatedAt               DateTime    @updatedAt\n\n  user  User        @relation(fields: [userId], references: [id])\n  items OrderItem[]\n}\n\nmodel OrderItem {\n  id        String  @id @default(cuid())\n  orderId   String\n  productId String\n  quantity  Int\n  price     Decimal @db.Decimal(12, 2)\n\n  order   Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)\n  product Product @relation(fields: [productId], references: [id])\n}\n\nmodel BankAccount {\n  id            String   @id @default(cuid())\n  bankName      String\n  accountHolder String\n  accountNumber String\n  isActive      Boolean  @default(false)\n  createdAt     DateTime @default(now())\n  updatedAt     DateTime @updatedAt\n\n  @@index([isActive, createdAt])\n}\n'
    };
    config.runtimeDataModel = JSON.parse('{"models":{"User":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"UserRole"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"cart","kind":"object","type":"Cart","relationName":"CartToUser"},{"name":"orders","kind":"object","type":"Order","relationName":"OrderToUser"}],"dbName":null,"schema":null},"Product":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"oldPrice","kind":"scalar","type":"Decimal"},{"name":"discount","kind":"scalar","type":"Int"},{"name":"rating","kind":"scalar","type":"Float"},{"name":"reviews","kind":"scalar","type":"Int"},{"name":"stock","kind":"scalar","type":"Int"},{"name":"image","kind":"scalar","type":"String"},{"name":"category","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"categoryRef","kind":"object","type":"Category","relationName":"CategoryToProduct"},{"name":"cartItems","kind":"object","type":"CartItem","relationName":"CartItemToProduct"},{"name":"orderItems","kind":"object","type":"OrderItem","relationName":"OrderItemToProduct"}],"dbName":null,"schema":null},"Category":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"products","kind":"object","type":"Product","relationName":"CategoryToProduct"}],"dbName":null,"schema":null},"Cart":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"user","kind":"object","type":"User","relationName":"CartToUser"},{"name":"items","kind":"object","type":"CartItem","relationName":"CartToCartItem"}],"dbName":null,"schema":null},"CartItem":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"cartId","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"cart","kind":"object","type":"Cart","relationName":"CartToCartItem"},{"name":"product","kind":"object","type":"Product","relationName":"CartItemToProduct"}],"dbName":null,"schema":null},"Order":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"OrderStatus"},{"name":"total","kind":"scalar","type":"Decimal"},{"name":"paymentMethod","kind":"scalar","type":"String"},{"name":"transferAccountSnapshot","kind":"scalar","type":"Json"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"User","relationName":"OrderToUser"},{"name":"items","kind":"object","type":"OrderItem","relationName":"OrderToOrderItem"}],"dbName":null,"schema":null},"OrderItem":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"order","kind":"object","type":"Order","relationName":"OrderToOrderItem"},{"name":"product","kind":"object","type":"Product","relationName":"OrderItemToProduct"}],"dbName":null,"schema":null},"BankAccount":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"bankName","kind":"scalar","type":"String"},{"name":"accountHolder","kind":"scalar","type":"String"},{"name":"accountNumber","kind":"scalar","type":"String"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
    defineDmmfProperty2(exports.Prisma, config.runtimeDataModel);
    config.parameterizationSchema = {
      strings: JSON.parse('["where","user","orderBy","cursor","cart","products","_count","categoryRef","cartItems","items","order","product","orderItems","orders","User.findUnique","User.findUniqueOrThrow","User.findFirst","User.findFirstOrThrow","User.findMany","data","User.createOne","User.createMany","User.createManyAndReturn","User.updateOne","User.updateMany","User.updateManyAndReturn","create","update","User.upsertOne","User.deleteOne","User.deleteMany","having","_min","_max","User.groupBy","User.aggregate","Product.findUnique","Product.findUniqueOrThrow","Product.findFirst","Product.findFirstOrThrow","Product.findMany","Product.createOne","Product.createMany","Product.createManyAndReturn","Product.updateOne","Product.updateMany","Product.updateManyAndReturn","Product.upsertOne","Product.deleteOne","Product.deleteMany","_avg","_sum","Product.groupBy","Product.aggregate","Category.findUnique","Category.findUniqueOrThrow","Category.findFirst","Category.findFirstOrThrow","Category.findMany","Category.createOne","Category.createMany","Category.createManyAndReturn","Category.updateOne","Category.updateMany","Category.updateManyAndReturn","Category.upsertOne","Category.deleteOne","Category.deleteMany","Category.groupBy","Category.aggregate","Cart.findUnique","Cart.findUniqueOrThrow","Cart.findFirst","Cart.findFirstOrThrow","Cart.findMany","Cart.createOne","Cart.createMany","Cart.createManyAndReturn","Cart.updateOne","Cart.updateMany","Cart.updateManyAndReturn","Cart.upsertOne","Cart.deleteOne","Cart.deleteMany","Cart.groupBy","Cart.aggregate","CartItem.findUnique","CartItem.findUniqueOrThrow","CartItem.findFirst","CartItem.findFirstOrThrow","CartItem.findMany","CartItem.createOne","CartItem.createMany","CartItem.createManyAndReturn","CartItem.updateOne","CartItem.updateMany","CartItem.updateManyAndReturn","CartItem.upsertOne","CartItem.deleteOne","CartItem.deleteMany","CartItem.groupBy","CartItem.aggregate","Order.findUnique","Order.findUniqueOrThrow","Order.findFirst","Order.findFirstOrThrow","Order.findMany","Order.createOne","Order.createMany","Order.createManyAndReturn","Order.updateOne","Order.updateMany","Order.updateManyAndReturn","Order.upsertOne","Order.deleteOne","Order.deleteMany","Order.groupBy","Order.aggregate","OrderItem.findUnique","OrderItem.findUniqueOrThrow","OrderItem.findFirst","OrderItem.findFirstOrThrow","OrderItem.findMany","OrderItem.createOne","OrderItem.createMany","OrderItem.createManyAndReturn","OrderItem.updateOne","OrderItem.updateMany","OrderItem.updateManyAndReturn","OrderItem.upsertOne","OrderItem.deleteOne","OrderItem.deleteMany","OrderItem.groupBy","OrderItem.aggregate","BankAccount.findUnique","BankAccount.findUniqueOrThrow","BankAccount.findFirst","BankAccount.findFirstOrThrow","BankAccount.findMany","BankAccount.createOne","BankAccount.createMany","BankAccount.createManyAndReturn","BankAccount.updateOne","BankAccount.updateMany","BankAccount.updateManyAndReturn","BankAccount.upsertOne","BankAccount.deleteOne","BankAccount.deleteMany","BankAccount.groupBy","BankAccount.aggregate","AND","OR","NOT","id","bankName","accountHolder","accountNumber","isActive","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","orderId","productId","quantity","price","userId","OrderStatus","status","total","paymentMethod","transferAccountSnapshot","string_contains","string_starts_with","string_ends_with","array_starts_with","array_ends_with","array_contains","cartId","every","some","none","name","slug","description","oldPrice","discount","rating","reviews","stock","image","category","categoryId","email","password","UserRole","role","cartId_productId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
      graph: "3wNOgAEMBAAAjQIAIA0AAI4CACCWAQAAiwIAMJcBAAAgABCYAQAAiwIAMJkBAQAAAAGeAUAA5wEAIZ8BQADnAQAhvwEBAOUBACHKAQEAAAABywEBAOUBACHNAQAAjALNASIBAAAAAQAgBwEAAPwBACAJAAD9AQAglgEAAPsBADCXAQAAAwAQmAEAAPsBADCZAQEA5QEAIa8BAQDlAQAhAQAAAAMAIAkEAACfAgAgCwAAmAIAIJYBAACeAgAwlwEAAAUAEJgBAACeAgAwmQEBAOUBACGsAQEA5QEAIa0BAgCWAgAhuwEBAOUBACECBAAAsQMAIAsAALUDACAKBAAAnwIAIAsAAJgCACCWAQAAngIAMJcBAAAFABCYAQAAngIAMJkBAQAAAAGsAQEA5QEAIa0BAgCWAgAhuwEBAOUBACHOAQAAnQIAIAMAAAAFACACAAAGADADAAAHACAKBQAAgAIAIJYBAAD_AQAwlwEAAAkAEJgBAAD_AQAwmQEBAOUBACGdASAA5gEAIZ4BQADnAQAhnwFAAOcBACG_AQEA5QEAIcABAQDlAQAhAQAAAAkAIBQHAACcAgAgCAAA_QEAIAwAAJQCACCWAQAAmQIAMJcBAAALABCYAQAAmQIAMJkBAQDlAQAhngFAAOcBACGfAUAA5wEAIa4BEACRAgAhvwEBAOUBACHBAQEA5QEAIcIBEACaAgAhwwECAJYCACHEAQgAmwIAIcUBAgCWAgAhxgECAJYCACHHAQEAkgIAIcgBAQCSAgAhyQEBAJICACEHBwAAtgMAIAgAAOYCACAMAACzAwAgwgEAALECACDHAQAAsQIAIMgBAACxAgAgyQEAALECACAUBwAAnAIAIAgAAP0BACAMAACUAgAglgEAAJkCADCXAQAACwAQmAEAAJkCADCZAQEAAAABngFAAOcBACGfAUAA5wEAIa4BEACRAgAhvwEBAAAAAcEBAQDlAQAhwgEQAJoCACHDAQIAlgIAIcQBCACbAgAhxQECAJYCACHGAQIAlgIAIccBAQCSAgAhyAEBAJICACHJAQEAkgIAIQMAAAALACACAAAMADADAAANACABAAAACwAgAwAAAAUAIAIAAAYAMAMAAAcAIAoKAACXAgAgCwAAmAIAIJYBAACVAgAwlwEAABEAEJgBAACVAgAwmQEBAOUBACGrAQEA5QEAIawBAQDlAQAhrQECAJYCACGuARAAkQIAIQIKAAC0AwAgCwAAtQMAIAoKAACXAgAgCwAAmAIAIJYBAACVAgAwlwEAABEAEJgBAACVAgAwmQEBAAAAAasBAQDlAQAhrAEBAOUBACGtAQIAlgIAIa4BEACRAgAhAwAAABEAIAIAABIAMAMAABMAIAMAAAARACACAAASADADAAATACABAAAAEQAgAQAAAAUAIAEAAAARACABAAAABQAgDQEAAPwBACAJAACUAgAglgEAAI8CADCXAQAAGgAQmAEAAI8CADCZAQEA5QEAIZ4BQADnAQAhnwFAAOcBACGvAQEA5QEAIbEBAACQArEBIrIBEACRAgAhswEBAJICACG0AQAAkwIAIAQBAADlAgAgCQAAswMAILMBAACxAgAgtAEAALECACANAQAA_AEAIAkAAJQCACCWAQAAjwIAMJcBAAAaABCYAQAAjwIAMJkBAQAAAAGeAUAA5wEAIZ8BQADnAQAhrwEBAOUBACGxAQAAkAKxASKyARAAkQIAIbMBAQCSAgAhtAEAAJMCACADAAAAGgAgAgAAGwAwAwAAHAAgAQAAABoAIAEAAAABACAMBAAAjQIAIA0AAI4CACCWAQAAiwIAMJcBAAAgABCYAQAAiwIAMJkBAQDlAQAhngFAAOcBACGfAUAA5wEAIb8BAQDlAQAhygEBAOUBACHLAQEA5QEAIc0BAACMAs0BIgIEAACxAwAgDQAAsgMAIAMAAAAgACACAAAhADADAAABACADAAAAIAAgAgAAIQAwAwAAAQAgAwAAACAAIAIAACEAMAMAAAEAIAkEAACvAwAgDQAAsAMAIJkBAQAAAAGeAUAAAAABnwFAAAAAAb8BAQAAAAHKAQEAAAABywEBAAAAAc0BAAAAzQECARMAACUAIAeZAQEAAAABngFAAAAAAZ8BQAAAAAG_AQEAAAABygEBAAAAAcsBAQAAAAHNAQAAAM0BAgETAAAnADABEwAAJwAwCQQAAJwDACANAACdAwAgmQEBAKMCACGeAUAApQIAIZ8BQAClAgAhvwEBAKMCACHKAQEAowIAIcsBAQCjAgAhzQEAAJsDzQEiAgAAAAEAIBMAACoAIAeZAQEAowIAIZ4BQAClAgAhnwFAAKUCACG_AQEAowIAIcoBAQCjAgAhywEBAKMCACHNAQAAmwPNASICAAAAIAAgEwAALAAgAgAAACAAIBMAACwAIAMAAAABACAaAAAlACAbAAAqACABAAAAAQAgAQAAACAAIAMGAACYAwAgIAAAmgMAICEAAJkDACAKlgEAAIcCADCXAQAAMwAQmAEAAIcCADCZAQEA2gEAIZ4BQADcAQAhnwFAANwBACG_AQEA2gEAIcoBAQDaAQAhywEBANoBACHNAQAAiALNASIDAAAAIAAgAgAAMgAwHwAAMwAgAwAAACAAIAIAACEAMAMAAAEAIAEAAAANACABAAAADQAgAwAAAAsAIAIAAAwAMAMAAA0AIAMAAAALACACAAAMADADAAANACADAAAACwAgAgAADAAwAwAADQAgEQcAAJcDACAIAACNAwAgDAAAjgMAIJkBAQAAAAGeAUAAAAABnwFAAAAAAa4BEAAAAAG_AQEAAAABwQEBAAAAAcIBEAAAAAHDAQIAAAABxAEIAAAAAcUBAgAAAAHGAQIAAAABxwEBAAAAAcgBAQAAAAHJAQEAAAABARMAADsAIA6ZAQEAAAABngFAAAAAAZ8BQAAAAAGuARAAAAABvwEBAAAAAcEBAQAAAAHCARAAAAABwwECAAAAAcQBCAAAAAHFAQIAAAABxgECAAAAAccBAQAAAAHIAQEAAAAByQEBAAAAAQETAAA9ADABEwAAPQAwAQAAAAkAIBEHAACWAwAgCAAA-AIAIAwAAPkCACCZAQEAowIAIZ4BQAClAgAhnwFAAKUCACGuARAArAIAIb8BAQCjAgAhwQEBAKMCACHCARAA9QIAIcMBAgCrAgAhxAEIAPYCACHFAQIAqwIAIcYBAgCrAgAhxwEBALgCACHIAQEAuAIAIckBAQC4AgAhAgAAAA0AIBMAAEEAIA6ZAQEAowIAIZ4BQAClAgAhnwFAAKUCACGuARAArAIAIb8BAQCjAgAhwQEBAKMCACHCARAA9QIAIcMBAgCrAgAhxAEIAPYCACHFAQIAqwIAIcYBAgCrAgAhxwEBALgCACHIAQEAuAIAIckBAQC4AgAhAgAAAAsAIBMAAEMAIAIAAAALACATAABDACABAAAACQAgAwAAAA0AIBoAADsAIBsAAEEAIAEAAAANACABAAAACwAgCQYAAJEDACAgAACUAwAgIQAAkwMAIDIAAJIDACAzAACVAwAgwgEAALECACDHAQAAsQIAIMgBAACxAgAgyQEAALECACARlgEAAIECADCXAQAASwAQmAEAAIECADCZAQEA2gEAIZ4BQADcAQAhnwFAANwBACGuARAA6gEAIb8BAQDaAQAhwQEBANoBACHCARAAggIAIcMBAgDpAQAhxAEIAIMCACHFAQIA6QEAIcYBAgDpAQAhxwEBAPEBACHIAQEA8QEAIckBAQDxAQAhAwAAAAsAIAIAAEoAMB8AAEsAIAMAAAALACACAAAMADADAAANACAKBQAAgAIAIJYBAAD_AQAwlwEAAAkAEJgBAAD_AQAwmQEBAAAAAZ0BIADmAQAhngFAAOcBACGfAUAA5wEAIb8BAQAAAAHAAQEAAAABAQAAAE4AIAEAAABOACABBQAAkAMAIAMAAAAJACACAABRADADAABOACADAAAACQAgAgAAUQAwAwAATgAgAwAAAAkAIAIAAFEAMAMAAE4AIAcFAACPAwAgmQEBAAAAAZ0BIAAAAAGeAUAAAAABnwFAAAAAAb8BAQAAAAHAAQEAAAABARMAAFUAIAaZAQEAAAABnQEgAAAAAZ4BQAAAAAGfAUAAAAABvwEBAAAAAcABAQAAAAEBEwAAVwAwARMAAFcAMAcFAADqAgAgmQEBAKMCACGdASAApAIAIZ4BQAClAgAhnwFAAKUCACG_AQEAowIAIcABAQCjAgAhAgAAAE4AIBMAAFoAIAaZAQEAowIAIZ0BIACkAgAhngFAAKUCACGfAUAApQIAIb8BAQCjAgAhwAEBAKMCACECAAAACQAgEwAAXAAgAgAAAAkAIBMAAFwAIAMAAABOACAaAABVACAbAABaACABAAAATgAgAQAAAAkAIAMGAADnAgAgIAAA6QIAICEAAOgCACAJlgEAAP4BADCXAQAAYwAQmAEAAP4BADCZAQEA2gEAIZ0BIADbAQAhngFAANwBACGfAUAA3AEAIb8BAQDaAQAhwAEBANoBACEDAAAACQAgAgAAYgAwHwAAYwAgAwAAAAkAIAIAAFEAMAMAAE4AIAcBAAD8AQAgCQAA_QEAIJYBAAD7AQAwlwEAAAMAEJgBAAD7AQAwmQEBAAAAAa8BAQAAAAEBAAAAZgAgAQAAAGYAIAIBAADlAgAgCQAA5gIAIAMAAAADACACAABpADADAABmACADAAAAAwAgAgAAaQAwAwAAZgAgAwAAAAMAIAIAAGkAMAMAAGYAIAQBAADjAgAgCQAA5AIAIJkBAQAAAAGvAQEAAAABARMAAG0AIAKZAQEAAAABrwEBAAAAAQETAABvADABEwAAbwAwBAEAANUCACAJAADWAgAgmQEBAKMCACGvAQEAowIAIQIAAABmACATAAByACACmQEBAKMCACGvAQEAowIAIQIAAAADACATAAB0ACACAAAAAwAgEwAAdAAgAwAAAGYAIBoAAG0AIBsAAHIAIAEAAABmACABAAAAAwAgAwYAANICACAgAADUAgAgIQAA0wIAIAWWAQAA-gEAMJcBAAB7ABCYAQAA-gEAMJkBAQDaAQAhrwEBANoBACEDAAAAAwAgAgAAegAwHwAAewAgAwAAAAMAIAIAAGkAMAMAAGYAIAEAAAAHACABAAAABwAgAwAAAAUAIAIAAAYAMAMAAAcAIAMAAAAFACACAAAGADADAAAHACADAAAABQAgAgAABgAwAwAABwAgBgQAANACACALAADRAgAgmQEBAAAAAawBAQAAAAGtAQIAAAABuwEBAAAAAQETAACDAQAgBJkBAQAAAAGsAQEAAAABrQECAAAAAbsBAQAAAAEBEwAAhQEAMAETAACFAQAwBgQAAM4CACALAADPAgAgmQEBAKMCACGsAQEAowIAIa0BAgCrAgAhuwEBAKMCACECAAAABwAgEwAAiAEAIASZAQEAowIAIawBAQCjAgAhrQECAKsCACG7AQEAowIAIQIAAAAFACATAACKAQAgAgAAAAUAIBMAAIoBACADAAAABwAgGgAAgwEAIBsAAIgBACABAAAABwAgAQAAAAUAIAUGAADJAgAgIAAAzAIAICEAAMsCACAyAADKAgAgMwAAzQIAIAeWAQAA-QEAMJcBAACRAQAQmAEAAPkBADCZAQEA2gEAIawBAQDaAQAhrQECAOkBACG7AQEA2gEAIQMAAAAFACACAACQAQAwHwAAkQEAIAMAAAAFACACAAAGADADAAAHACABAAAAHAAgAQAAABwAIAMAAAAaACACAAAbADADAAAcACADAAAAGgAgAgAAGwAwAwAAHAAgAwAAABoAIAIAABsAMAMAABwAIAoBAADHAgAgCQAAyAIAIJkBAQAAAAGeAUAAAAABnwFAAAAAAa8BAQAAAAGxAQAAALEBArIBEAAAAAGzAQEAAAABtAGAAAAAAQETAACZAQAgCJkBAQAAAAGeAUAAAAABnwFAAAAAAa8BAQAAAAGxAQAAALEBArIBEAAAAAGzAQEAAAABtAGAAAAAAQETAACbAQAwARMAAJsBADAKAQAAuQIAIAkAALoCACCZAQEAowIAIZ4BQAClAgAhnwFAAKUCACGvAQEAowIAIbEBAAC3ArEBIrIBEACsAgAhswEBALgCACG0AYAAAAABAgAAABwAIBMAAJ4BACAImQEBAKMCACGeAUAApQIAIZ8BQAClAgAhrwEBAKMCACGxAQAAtwKxASKyARAArAIAIbMBAQC4AgAhtAGAAAAAAQIAAAAaACATAACgAQAgAgAAABoAIBMAAKABACADAAAAHAAgGgAAmQEAIBsAAJ4BACABAAAAHAAgAQAAABoAIAcGAACyAgAgIAAAtQIAICEAALQCACAyAACzAgAgMwAAtgIAILMBAACxAgAgtAEAALECACALlgEAAO8BADCXAQAApwEAEJgBAADvAQAwmQEBANoBACGeAUAA3AEAIZ8BQADcAQAhrwEBANoBACGxAQAA8AGxASKyARAA6gEAIbMBAQDxAQAhtAEAAPIBACADAAAAGgAgAgAApgEAMB8AAKcBACADAAAAGgAgAgAAGwAwAwAAHAAgAQAAABMAIAEAAAATACADAAAAEQAgAgAAEgAwAwAAEwAgAwAAABEAIAIAABIAMAMAABMAIAMAAAARACACAAASADADAAATACAHCgAArwIAIAsAALACACCZAQEAAAABqwEBAAAAAawBAQAAAAGtAQIAAAABrgEQAAAAAQETAACvAQAgBZkBAQAAAAGrAQEAAAABrAEBAAAAAa0BAgAAAAGuARAAAAABARMAALEBADABEwAAsQEAMAcKAACtAgAgCwAArgIAIJkBAQCjAgAhqwEBAKMCACGsAQEAowIAIa0BAgCrAgAhrgEQAKwCACECAAAAEwAgEwAAtAEAIAWZAQEAowIAIasBAQCjAgAhrAEBAKMCACGtAQIAqwIAIa4BEACsAgAhAgAAABEAIBMAALYBACACAAAAEQAgEwAAtgEAIAMAAAATACAaAACvAQAgGwAAtAEAIAEAAAATACABAAAAEQAgBQYAAKYCACAgAACpAgAgIQAAqAIAIDIAAKcCACAzAACqAgAgCJYBAADoAQAwlwEAAL0BABCYAQAA6AEAMJkBAQDaAQAhqwEBANoBACGsAQEA2gEAIa0BAgDpAQAhrgEQAOoBACEDAAAAEQAgAgAAvAEAMB8AAL0BACADAAAAEQAgAgAAEgAwAwAAEwAgCpYBAADkAQAwlwEAAMMBABCYAQAA5AEAMJkBAQAAAAGaAQEA5QEAIZsBAQDlAQAhnAEBAOUBACGdASAA5gEAIZ4BQADnAQAhnwFAAOcBACEBAAAAwAEAIAEAAADAAQAgCpYBAADkAQAwlwEAAMMBABCYAQAA5AEAMJkBAQDlAQAhmgEBAOUBACGbAQEA5QEAIZwBAQDlAQAhnQEgAOYBACGeAUAA5wEAIZ8BQADnAQAhAAMAAADDAQAgAgAAxAEAMAMAAMABACADAAAAwwEAIAIAAMQBADADAADAAQAgAwAAAMMBACACAADEAQAwAwAAwAEAIAeZAQEAAAABmgEBAAAAAZsBAQAAAAGcAQEAAAABnQEgAAAAAZ4BQAAAAAGfAUAAAAABARMAAMgBACAHmQEBAAAAAZoBAQAAAAGbAQEAAAABnAEBAAAAAZ0BIAAAAAGeAUAAAAABnwFAAAAAAQETAADKAQAwARMAAMoBADAHmQEBAKMCACGaAQEAowIAIZsBAQCjAgAhnAEBAKMCACGdASAApAIAIZ4BQAClAgAhnwFAAKUCACECAAAAwAEAIBMAAM0BACAHmQEBAKMCACGaAQEAowIAIZsBAQCjAgAhnAEBAKMCACGdASAApAIAIZ4BQAClAgAhnwFAAKUCACECAAAAwwEAIBMAAM8BACACAAAAwwEAIBMAAM8BACADAAAAwAEAIBoAAMgBACAbAADNAQAgAQAAAMABACABAAAAwwEAIAMGAACgAgAgIAAAogIAICEAAKECACAKlgEAANkBADCXAQAA1gEAEJgBAADZAQAwmQEBANoBACGaAQEA2gEAIZsBAQDaAQAhnAEBANoBACGdASAA2wEAIZ4BQADcAQAhnwFAANwBACEDAAAAwwEAIAIAANUBADAfAADWAQAgAwAAAMMBACACAADEAQAwAwAAwAEAIAqWAQAA2QEAMJcBAADWAQAQmAEAANkBADCZAQEA2gEAIZoBAQDaAQAhmwEBANoBACGcAQEA2gEAIZ0BIADbAQAhngFAANwBACGfAUAA3AEAIQ4GAADeAQAgIAAA4wEAICEAAOMBACCgAQEAAAABoQEBAAAABKIBAQAAAASjAQEAAAABpAEBAAAAAaUBAQAAAAGmAQEAAAABpwEBAOIBACGoAQEAAAABqQEBAAAAAaoBAQAAAAEFBgAA3gEAICAAAOEBACAhAADhAQAgoAEgAAAAAacBIADgAQAhCwYAAN4BACAgAADfAQAgIQAA3wEAIKABQAAAAAGhAUAAAAAEogFAAAAABKMBQAAAAAGkAUAAAAABpQFAAAAAAaYBQAAAAAGnAUAA3QEAIQsGAADeAQAgIAAA3wEAICEAAN8BACCgAUAAAAABoQFAAAAABKIBQAAAAASjAUAAAAABpAFAAAAAAaUBQAAAAAGmAUAAAAABpwFAAN0BACEIoAECAAAAAaEBAgAAAASiAQIAAAAEowECAAAAAaQBAgAAAAGlAQIAAAABpgECAAAAAacBAgDeAQAhCKABQAAAAAGhAUAAAAAEogFAAAAABKMBQAAAAAGkAUAAAAABpQFAAAAAAaYBQAAAAAGnAUAA3wEAIQUGAADeAQAgIAAA4QEAICEAAOEBACCgASAAAAABpwEgAOABACECoAEgAAAAAacBIADhAQAhDgYAAN4BACAgAADjAQAgIQAA4wEAIKABAQAAAAGhAQEAAAAEogEBAAAABKMBAQAAAAGkAQEAAAABpQEBAAAAAaYBAQAAAAGnAQEA4gEAIagBAQAAAAGpAQEAAAABqgEBAAAAAQugAQEAAAABoQEBAAAABKIBAQAAAASjAQEAAAABpAEBAAAAAaUBAQAAAAGmAQEAAAABpwEBAOMBACGoAQEAAAABqQEBAAAAAaoBAQAAAAEKlgEAAOQBADCXAQAAwwEAEJgBAADkAQAwmQEBAOUBACGaAQEA5QEAIZsBAQDlAQAhnAEBAOUBACGdASAA5gEAIZ4BQADnAQAhnwFAAOcBACELoAEBAAAAAaEBAQAAAASiAQEAAAAEowEBAAAAAaQBAQAAAAGlAQEAAAABpgEBAAAAAacBAQDjAQAhqAEBAAAAAakBAQAAAAGqAQEAAAABAqABIAAAAAGnASAA4QEAIQigAUAAAAABoQFAAAAABKIBQAAAAASjAUAAAAABpAFAAAAAAaUBQAAAAAGmAUAAAAABpwFAAN8BACEIlgEAAOgBADCXAQAAvQEAEJgBAADoAQAwmQEBANoBACGrAQEA2gEAIawBAQDaAQAhrQECAOkBACGuARAA6gEAIQ0GAADeAQAgIAAA3gEAICEAAN4BACAyAADuAQAgMwAA3gEAIKABAgAAAAGhAQIAAAAEogECAAAABKMBAgAAAAGkAQIAAAABpQECAAAAAaYBAgAAAAGnAQIA7QEAIQ0GAADeAQAgIAAA7AEAICEAAOwBACAyAADsAQAgMwAA7AEAIKABEAAAAAGhARAAAAAEogEQAAAABKMBEAAAAAGkARAAAAABpQEQAAAAAaYBEAAAAAGnARAA6wEAIQ0GAADeAQAgIAAA7AEAICEAAOwBACAyAADsAQAgMwAA7AEAIKABEAAAAAGhARAAAAAEogEQAAAABKMBEAAAAAGkARAAAAABpQEQAAAAAaYBEAAAAAGnARAA6wEAIQigARAAAAABoQEQAAAABKIBEAAAAASjARAAAAABpAEQAAAAAaUBEAAAAAGmARAAAAABpwEQAOwBACENBgAA3gEAICAAAN4BACAhAADeAQAgMgAA7gEAIDMAAN4BACCgAQIAAAABoQECAAAABKIBAgAAAASjAQIAAAABpAECAAAAAaUBAgAAAAGmAQIAAAABpwECAO0BACEIoAEIAAAAAaEBCAAAAASiAQgAAAAEowEIAAAAAaQBCAAAAAGlAQgAAAABpgEIAAAAAacBCADuAQAhC5YBAADvAQAwlwEAAKcBABCYAQAA7wEAMJkBAQDaAQAhngFAANwBACGfAUAA3AEAIa8BAQDaAQAhsQEAAPABsQEisgEQAOoBACGzAQEA8QEAIbQBAADyAQAgBwYAAN4BACAgAAD4AQAgIQAA-AEAIKABAAAAsQECoQEAAACxAQiiAQAAALEBCKcBAAD3AbEBIg4GAADzAQAgIAAA9gEAICEAAPYBACCgAQEAAAABoQEBAAAABaIBAQAAAAWjAQEAAAABpAEBAAAAAaUBAQAAAAGmAQEAAAABpwEBAPUBACGoAQEAAAABqQEBAAAAAaoBAQAAAAEPBgAA8wEAICAAAPQBACAhAAD0AQAgoAGAAAAAAaMBgAAAAAGkAYAAAAABpQGAAAAAAaYBgAAAAAGnAYAAAAABtQEBAAAAAbYBAQAAAAG3AQEAAAABuAGAAAAAAbkBgAAAAAG6AYAAAAABCKABAgAAAAGhAQIAAAAFogECAAAABaMBAgAAAAGkAQIAAAABpQECAAAAAaYBAgAAAAGnAQIA8wEAIQygAYAAAAABowGAAAAAAaQBgAAAAAGlAYAAAAABpgGAAAAAAacBgAAAAAG1AQEAAAABtgEBAAAAAbcBAQAAAAG4AYAAAAABuQGAAAAAAboBgAAAAAEOBgAA8wEAICAAAPYBACAhAAD2AQAgoAEBAAAAAaEBAQAAAAWiAQEAAAAFowEBAAAAAaQBAQAAAAGlAQEAAAABpgEBAAAAAacBAQD1AQAhqAEBAAAAAakBAQAAAAGqAQEAAAABC6ABAQAAAAGhAQEAAAAFogEBAAAABaMBAQAAAAGkAQEAAAABpQEBAAAAAaYBAQAAAAGnAQEA9gEAIagBAQAAAAGpAQEAAAABqgEBAAAAAQcGAADeAQAgIAAA-AEAICEAAPgBACCgAQAAALEBAqEBAAAAsQEIogEAAACxAQinAQAA9wGxASIEoAEAAACxAQKhAQAAALEBCKIBAAAAsQEIpwEAAPgBsQEiB5YBAAD5AQAwlwEAAJEBABCYAQAA-QEAMJkBAQDaAQAhrAEBANoBACGtAQIA6QEAIbsBAQDaAQAhBZYBAAD6AQAwlwEAAHsAEJgBAAD6AQAwmQEBANoBACGvAQEA2gEAIQcBAAD8AQAgCQAA_QEAIJYBAAD7AQAwlwEAAAMAEJgBAAD7AQAwmQEBAOUBACGvAQEA5QEAIQ4EAACNAgAgDQAAjgIAIJYBAACLAgAwlwEAACAAEJgBAACLAgAwmQEBAOUBACGeAUAA5wEAIZ8BQADnAQAhvwEBAOUBACHKAQEA5QEAIcsBAQDlAQAhzQEAAIwCzQEizwEAACAAINABAAAgACADvAEAAAUAIL0BAAAFACC-AQAABQAgCZYBAAD-AQAwlwEAAGMAEJgBAAD-AQAwmQEBANoBACGdASAA2wEAIZ4BQADcAQAhnwFAANwBACG_AQEA2gEAIcABAQDaAQAhCgUAAIACACCWAQAA_wEAMJcBAAAJABCYAQAA_wEAMJkBAQDlAQAhnQEgAOYBACGeAUAA5wEAIZ8BQADnAQAhvwEBAOUBACHAAQEA5QEAIQO8AQAACwAgvQEAAAsAIL4BAAALACARlgEAAIECADCXAQAASwAQmAEAAIECADCZAQEA2gEAIZ4BQADcAQAhnwFAANwBACGuARAA6gEAIb8BAQDaAQAhwQEBANoBACHCARAAggIAIcMBAgDpAQAhxAEIAIMCACHFAQIA6QEAIcYBAgDpAQAhxwEBAPEBACHIAQEA8QEAIckBAQDxAQAhDQYAAPMBACAgAACGAgAgIQAAhgIAIDIAAIYCACAzAACGAgAgoAEQAAAAAaEBEAAAAAWiARAAAAAFowEQAAAAAaQBEAAAAAGlARAAAAABpgEQAAAAAacBEACFAgAhDQYAAN4BACAgAADuAQAgIQAA7gEAIDIAAO4BACAzAADuAQAgoAEIAAAAAaEBCAAAAASiAQgAAAAEowEIAAAAAaQBCAAAAAGlAQgAAAABpgEIAAAAAacBCACEAgAhDQYAAN4BACAgAADuAQAgIQAA7gEAIDIAAO4BACAzAADuAQAgoAEIAAAAAaEBCAAAAASiAQgAAAAEowEIAAAAAaQBCAAAAAGlAQgAAAABpgEIAAAAAacBCACEAgAhDQYAAPMBACAgAACGAgAgIQAAhgIAIDIAAIYCACAzAACGAgAgoAEQAAAAAaEBEAAAAAWiARAAAAAFowEQAAAAAaQBEAAAAAGlARAAAAABpgEQAAAAAacBEACFAgAhCKABEAAAAAGhARAAAAAFogEQAAAABaMBEAAAAAGkARAAAAABpQEQAAAAAaYBEAAAAAGnARAAhgIAIQqWAQAAhwIAMJcBAAAzABCYAQAAhwIAMJkBAQDaAQAhngFAANwBACGfAUAA3AEAIb8BAQDaAQAhygEBANoBACHLAQEA2gEAIc0BAACIAs0BIgcGAADeAQAgIAAAigIAICEAAIoCACCgAQAAAM0BAqEBAAAAzQEIogEAAADNAQinAQAAiQLNASIHBgAA3gEAICAAAIoCACAhAACKAgAgoAEAAADNAQKhAQAAAM0BCKIBAAAAzQEIpwEAAIkCzQEiBKABAAAAzQECoQEAAADNAQiiAQAAAM0BCKcBAACKAs0BIgwEAACNAgAgDQAAjgIAIJYBAACLAgAwlwEAACAAEJgBAACLAgAwmQEBAOUBACGeAUAA5wEAIZ8BQADnAQAhvwEBAOUBACHKAQEA5QEAIcsBAQDlAQAhzQEAAIwCzQEiBKABAAAAzQECoQEAAADNAQiiAQAAAM0BCKcBAACKAs0BIgkBAAD8AQAgCQAA_QEAIJYBAAD7AQAwlwEAAAMAEJgBAAD7AQAwmQEBAOUBACGvAQEA5QEAIc8BAAADACDQAQAAAwAgA7wBAAAaACC9AQAAGgAgvgEAABoAIA0BAAD8AQAgCQAAlAIAIJYBAACPAgAwlwEAABoAEJgBAACPAgAwmQEBAOUBACGeAUAA5wEAIZ8BQADnAQAhrwEBAOUBACGxAQAAkAKxASKyARAAkQIAIbMBAQCSAgAhtAEAAJMCACAEoAEAAACxAQKhAQAAALEBCKIBAAAAsQEIpwEAAPgBsQEiCKABEAAAAAGhARAAAAAEogEQAAAABKMBEAAAAAGkARAAAAABpQEQAAAAAaYBEAAAAAGnARAA7AEAIQugAQEAAAABoQEBAAAABaIBAQAAAAWjAQEAAAABpAEBAAAAAaUBAQAAAAGmAQEAAAABpwEBAPYBACGoAQEAAAABqQEBAAAAAaoBAQAAAAEMoAGAAAAAAaMBgAAAAAGkAYAAAAABpQGAAAAAAaYBgAAAAAGnAYAAAAABtQEBAAAAAbYBAQAAAAG3AQEAAAABuAGAAAAAAbkBgAAAAAG6AYAAAAABA7wBAAARACC9AQAAEQAgvgEAABEAIAoKAACXAgAgCwAAmAIAIJYBAACVAgAwlwEAABEAEJgBAACVAgAwmQEBAOUBACGrAQEA5QEAIawBAQDlAQAhrQECAJYCACGuARAAkQIAIQigAQIAAAABoQECAAAABKIBAgAAAASjAQIAAAABpAECAAAAAaUBAgAAAAGmAQIAAAABpwECAN4BACEPAQAA_AEAIAkAAJQCACCWAQAAjwIAMJcBAAAaABCYAQAAjwIAMJkBAQDlAQAhngFAAOcBACGfAUAA5wEAIa8BAQDlAQAhsQEAAJACsQEisgEQAJECACGzAQEAkgIAIbQBAACTAgAgzwEAABoAINABAAAaACAWBwAAnAIAIAgAAP0BACAMAACUAgAglgEAAJkCADCXAQAACwAQmAEAAJkCADCZAQEA5QEAIZ4BQADnAQAhnwFAAOcBACGuARAAkQIAIb8BAQDlAQAhwQEBAOUBACHCARAAmgIAIcMBAgCWAgAhxAEIAJsCACHFAQIAlgIAIcYBAgCWAgAhxwEBAJICACHIAQEAkgIAIckBAQCSAgAhzwEAAAsAINABAAALACAUBwAAnAIAIAgAAP0BACAMAACUAgAglgEAAJkCADCXAQAACwAQmAEAAJkCADCZAQEA5QEAIZ4BQADnAQAhnwFAAOcBACGuARAAkQIAIb8BAQDlAQAhwQEBAOUBACHCARAAmgIAIcMBAgCWAgAhxAEIAJsCACHFAQIAlgIAIcYBAgCWAgAhxwEBAJICACHIAQEAkgIAIckBAQCSAgAhCKABEAAAAAGhARAAAAAFogEQAAAABaMBEAAAAAGkARAAAAABpQEQAAAAAaYBEAAAAAGnARAAhgIAIQigAQgAAAABoQEIAAAABKIBCAAAAASjAQgAAAABpAEIAAAAAaUBCAAAAAGmAQgAAAABpwEIAO4BACEMBQAAgAIAIJYBAAD_AQAwlwEAAAkAEJgBAAD_AQAwmQEBAOUBACGdASAA5gEAIZ4BQADnAQAhnwFAAOcBACG_AQEA5QEAIcABAQDlAQAhzwEAAAkAINABAAAJACACrAEBAAAAAbsBAQAAAAEJBAAAnwIAIAsAAJgCACCWAQAAngIAMJcBAAAFABCYAQAAngIAMJkBAQDlAQAhrAEBAOUBACGtAQIAlgIAIbsBAQDlAQAhCQEAAPwBACAJAAD9AQAglgEAAPsBADCXAQAAAwAQmAEAAPsBADCZAQEA5QEAIa8BAQDlAQAhzwEAAAMAINABAAADACAAAAAB1AEBAAAAAQHUASAAAAABAdQBQAAAAAEAAAAAAAXUAQIAAAAB2gECAAAAAdsBAgAAAAHcAQIAAAAB3QECAAAAAQXUARAAAAAB2gEQAAAAAdsBEAAAAAHcARAAAAAB3QEQAAAAAQUaAADYAwAgGwAA3gMAINEBAADZAwAg0gEAAN0DACDXAQAAHAAgBRoAANYDACAbAADbAwAg0QEAANcDACDSAQAA2gMAINcBAAANACADGgAA2AMAINEBAADZAwAg1wEAABwAIAMaAADWAwAg0QEAANcDACDXAQAADQAgAAAAAAAAAdQBAAAAsQECAdQBAQAAAAEFGgAA0AMAIBsAANQDACDRAQAA0QMAINIBAADTAwAg1wEAAAEAIAsaAAC7AgAwGwAAwAIAMNEBAAC8AgAw0gEAAL0CADDTAQAAvgIAINQBAAC_AgAw1QEAAL8CADDWAQAAvwIAMNcBAAC_AgAw2AEAAMECADDZAQAAwgIAMAULAACwAgAgmQEBAAAAAawBAQAAAAGtAQIAAAABrgEQAAAAAQIAAAATACAaAADGAgAgAwAAABMAIBoAAMYCACAbAADFAgAgARMAANIDADAKCgAAlwIAIAsAAJgCACCWAQAAlQIAMJcBAAARABCYAQAAlQIAMJkBAQAAAAGrAQEA5QEAIawBAQDlAQAhrQECAJYCACGuARAAkQIAIQIAAAATACATAADFAgAgAgAAAMMCACATAADEAgAgCJYBAADCAgAwlwEAAMMCABCYAQAAwgIAMJkBAQDlAQAhqwEBAOUBACGsAQEA5QEAIa0BAgCWAgAhrgEQAJECACEIlgEAAMICADCXAQAAwwIAEJgBAADCAgAwmQEBAOUBACGrAQEA5QEAIawBAQDlAQAhrQECAJYCACGuARAAkQIAIQSZAQEAowIAIawBAQCjAgAhrQECAKsCACGuARAArAIAIQULAACuAgAgmQEBAKMCACGsAQEAowIAIa0BAgCrAgAhrgEQAKwCACEFCwAAsAIAIJkBAQAAAAGsAQEAAAABrQECAAAAAa4BEAAAAAEDGgAA0AMAINEBAADRAwAg1wEAAAEAIAQaAAC7AgAw0QEAALwCADDTAQAAvgIAINcBAAC_AgAwAAAAAAAFGgAAyAMAIBsAAM4DACDRAQAAyQMAINIBAADNAwAg1wEAAGYAIAUaAADGAwAgGwAAywMAINEBAADHAwAg0gEAAMoDACDXAQAADQAgAxoAAMgDACDRAQAAyQMAINcBAABmACADGgAAxgMAINEBAADHAwAg1wEAAA0AIAAAAAUaAADAAwAgGwAAxAMAINEBAADBAwAg0gEAAMMDACDXAQAAAQAgCxoAANcCADAbAADcAgAw0QEAANgCADDSAQAA2QIAMNMBAADaAgAg1AEAANsCADDVAQAA2wIAMNYBAADbAgAw1wEAANsCADDYAQAA3QIAMNkBAADeAgAwBAsAANECACCZAQEAAAABrAEBAAAAAa0BAgAAAAECAAAABwAgGgAA4gIAIAMAAAAHACAaAADiAgAgGwAA4QIAIAETAADCAwAwCgQAAJ8CACALAACYAgAglgEAAJ4CADCXAQAABQAQmAEAAJ4CADCZAQEAAAABrAEBAOUBACGtAQIAlgIAIbsBAQDlAQAhzgEAAJ0CACACAAAABwAgEwAA4QIAIAIAAADfAgAgEwAA4AIAIAeWAQAA3gIAMJcBAADfAgAQmAEAAN4CADCZAQEA5QEAIawBAQDlAQAhrQECAJYCACG7AQEA5QEAIQeWAQAA3gIAMJcBAADfAgAQmAEAAN4CADCZAQEA5QEAIawBAQDlAQAhrQECAJYCACG7AQEA5QEAIQOZAQEAowIAIawBAQCjAgAhrQECAKsCACEECwAAzwIAIJkBAQCjAgAhrAEBAKMCACGtAQIAqwIAIQQLAADRAgAgmQEBAAAAAawBAQAAAAGtAQIAAAABAxoAAMADACDRAQAAwQMAINcBAAABACAEGgAA1wIAMNEBAADYAgAw0wEAANoCACDXAQAA2wIAMAIEAACxAwAgDQAAsgMAIAAAAAALGgAA6wIAMBsAAPACADDRAQAA7AIAMNIBAADtAgAw0wEAAO4CACDUAQAA7wIAMNUBAADvAgAw1gEAAO8CADDXAQAA7wIAMNgBAADxAgAw2QEAAPICADAPCAAAjQMAIAwAAI4DACCZAQEAAAABngFAAAAAAZ8BQAAAAAGuARAAAAABvwEBAAAAAcEBAQAAAAHCARAAAAABwwECAAAAAcQBCAAAAAHFAQIAAAABxgECAAAAAccBAQAAAAHIAQEAAAABAgAAAA0AIBoAAIwDACADAAAADQAgGgAAjAMAIBsAAPcCACABEwAAvwMAMBQHAACcAgAgCAAA_QEAIAwAAJQCACCWAQAAmQIAMJcBAAALABCYAQAAmQIAMJkBAQAAAAGeAUAA5wEAIZ8BQADnAQAhrgEQAJECACG_AQEAAAABwQEBAOUBACHCARAAmgIAIcMBAgCWAgAhxAEIAJsCACHFAQIAlgIAIcYBAgCWAgAhxwEBAJICACHIAQEAkgIAIckBAQCSAgAhAgAAAA0AIBMAAPcCACACAAAA8wIAIBMAAPQCACARlgEAAPICADCXAQAA8wIAEJgBAADyAgAwmQEBAOUBACGeAUAA5wEAIZ8BQADnAQAhrgEQAJECACG_AQEA5QEAIcEBAQDlAQAhwgEQAJoCACHDAQIAlgIAIcQBCACbAgAhxQECAJYCACHGAQIAlgIAIccBAQCSAgAhyAEBAJICACHJAQEAkgIAIRGWAQAA8gIAMJcBAADzAgAQmAEAAPICADCZAQEA5QEAIZ4BQADnAQAhnwFAAOcBACGuARAAkQIAIb8BAQDlAQAhwQEBAOUBACHCARAAmgIAIcMBAgCWAgAhxAEIAJsCACHFAQIAlgIAIcYBAgCWAgAhxwEBAJICACHIAQEAkgIAIckBAQCSAgAhDZkBAQCjAgAhngFAAKUCACGfAUAApQIAIa4BEACsAgAhvwEBAKMCACHBAQEAowIAIcIBEAD1AgAhwwECAKsCACHEAQgA9gIAIcUBAgCrAgAhxgECAKsCACHHAQEAuAIAIcgBAQC4AgAhBdQBEAAAAAHaARAAAAAB2wEQAAAAAdwBEAAAAAHdARAAAAABBdQBCAAAAAHaAQgAAAAB2wEIAAAAAdwBCAAAAAHdAQgAAAABDwgAAPgCACAMAAD5AgAgmQEBAKMCACGeAUAApQIAIZ8BQAClAgAhrgEQAKwCACG_AQEAowIAIcEBAQCjAgAhwgEQAPUCACHDAQIAqwIAIcQBCAD2AgAhxQECAKsCACHGAQIAqwIAIccBAQC4AgAhyAEBALgCACELGgAAgwMAMBsAAIcDADDRAQAAhAMAMNIBAACFAwAw0wEAAIYDACDUAQAA2wIAMNUBAADbAgAw1gEAANsCADDXAQAA2wIAMNgBAACIAwAw2QEAAN4CADALGgAA-gIAMBsAAP4CADDRAQAA-wIAMNIBAAD8AgAw0wEAAP0CACDUAQAAvwIAMNUBAAC_AgAw1gEAAL8CADDXAQAAvwIAMNgBAAD_AgAw2QEAAMICADAFCgAArwIAIJkBAQAAAAGrAQEAAAABrQECAAAAAa4BEAAAAAECAAAAEwAgGgAAggMAIAMAAAATACAaAACCAwAgGwAAgQMAIAETAAC-AwAwAgAAABMAIBMAAIEDACACAAAAwwIAIBMAAIADACAEmQEBAKMCACGrAQEAowIAIa0BAgCrAgAhrgEQAKwCACEFCgAArQIAIJkBAQCjAgAhqwEBAKMCACGtAQIAqwIAIa4BEACsAgAhBQoAAK8CACCZAQEAAAABqwEBAAAAAa0BAgAAAAGuARAAAAABBAQAANACACCZAQEAAAABrQECAAAAAbsBAQAAAAECAAAABwAgGgAAiwMAIAMAAAAHACAaAACLAwAgGwAAigMAIAETAAC9AwAwAgAAAAcAIBMAAIoDACACAAAA3wIAIBMAAIkDACADmQEBAKMCACGtAQIAqwIAIbsBAQCjAgAhBAQAAM4CACCZAQEAowIAIa0BAgCrAgAhuwEBAKMCACEEBAAA0AIAIJkBAQAAAAGtAQIAAAABuwEBAAAAAQ8IAACNAwAgDAAAjgMAIJkBAQAAAAGeAUAAAAABnwFAAAAAAa4BEAAAAAG_AQEAAAABwQEBAAAAAcIBEAAAAAHDAQIAAAABxAEIAAAAAcUBAgAAAAHGAQIAAAABxwEBAAAAAcgBAQAAAAEEGgAAgwMAMNEBAACEAwAw0wEAAIYDACDXAQAA2wIAMAQaAAD6AgAw0QEAAPsCADDTAQAA_QIAINcBAAC_AgAwBBoAAOsCADDRAQAA7AIAMNMBAADuAgAg1wEAAO8CADAAAAAAAAAHGgAAuAMAIBsAALsDACDRAQAAuQMAINIBAAC6AwAg1QEAAAkAINYBAAAJACDXAQAATgAgAxoAALgDACDRAQAAuQMAINcBAABOACAAAAAB1AEAAADNAQIHGgAAqgMAIBsAAK0DACDRAQAAqwMAINIBAACsAwAg1QEAAAMAINYBAAADACDXAQAAZgAgCxoAAJ4DADAbAACjAwAw0QEAAJ8DADDSAQAAoAMAMNMBAAChAwAg1AEAAKIDADDVAQAAogMAMNYBAACiAwAw1wEAAKIDADDYAQAApAMAMNkBAAClAwAwCAkAAMgCACCZAQEAAAABngFAAAAAAZ8BQAAAAAGxAQAAALEBArIBEAAAAAGzAQEAAAABtAGAAAAAAQIAAAAcACAaAACpAwAgAwAAABwAIBoAAKkDACAbAACoAwAgARMAALcDADANAQAA_AEAIAkAAJQCACCWAQAAjwIAMJcBAAAaABCYAQAAjwIAMJkBAQAAAAGeAUAA5wEAIZ8BQADnAQAhrwEBAOUBACGxAQAAkAKxASKyARAAkQIAIbMBAQCSAgAhtAEAAJMCACACAAAAHAAgEwAAqAMAIAIAAACmAwAgEwAApwMAIAuWAQAApQMAMJcBAACmAwAQmAEAAKUDADCZAQEA5QEAIZ4BQADnAQAhnwFAAOcBACGvAQEA5QEAIbEBAACQArEBIrIBEACRAgAhswEBAJICACG0AQAAkwIAIAuWAQAApQMAMJcBAACmAwAQmAEAAKUDADCZAQEA5QEAIZ4BQADnAQAhnwFAAOcBACGvAQEA5QEAIbEBAACQArEBIrIBEACRAgAhswEBAJICACG0AQAAkwIAIAeZAQEAowIAIZ4BQAClAgAhnwFAAKUCACGxAQAAtwKxASKyARAArAIAIbMBAQC4AgAhtAGAAAAAAQgJAAC6AgAgmQEBAKMCACGeAUAApQIAIZ8BQAClAgAhsQEAALcCsQEisgEQAKwCACGzAQEAuAIAIbQBgAAAAAEICQAAyAIAIJkBAQAAAAGeAUAAAAABnwFAAAAAAbEBAAAAsQECsgEQAAAAAbMBAQAAAAG0AYAAAAABAgkAAOQCACCZAQEAAAABAgAAAGYAIBoAAKoDACADAAAAAwAgGgAAqgMAIBsAAK4DACAEAAAAAwAgCQAA1gIAIBMAAK4DACCZAQEAowIAIQIJAADWAgAgmQEBAKMCACEDGgAAqgMAINEBAACrAwAg1wEAAGYAIAQaAACeAwAw0QEAAJ8DADDTAQAAoQMAINcBAACiAwAwAgEAAOUCACAJAADmAgAgAAAEAQAA5QIAIAkAALMDACCzAQAAsQIAILQBAACxAgAgBwcAALYDACAIAADmAgAgDAAAswMAIMIBAACxAgAgxwEAALECACDIAQAAsQIAIMkBAACxAgAgAQUAAJADACAHmQEBAAAAAZ4BQAAAAAGfAUAAAAABsQEAAACxAQKyARAAAAABswEBAAAAAbQBgAAAAAEGmQEBAAAAAZ0BIAAAAAGeAUAAAAABnwFAAAAAAb8BAQAAAAHAAQEAAAABAgAAAE4AIBoAALgDACADAAAACQAgGgAAuAMAIBsAALwDACAIAAAACQAgEwAAvAMAIJkBAQCjAgAhnQEgAKQCACGeAUAApQIAIZ8BQAClAgAhvwEBAKMCACHAAQEAowIAIQaZAQEAowIAIZ0BIACkAgAhngFAAKUCACGfAUAApQIAIb8BAQCjAgAhwAEBAKMCACEDmQEBAAAAAa0BAgAAAAG7AQEAAAABBJkBAQAAAAGrAQEAAAABrQECAAAAAa4BEAAAAAENmQEBAAAAAZ4BQAAAAAGfAUAAAAABrgEQAAAAAb8BAQAAAAHBAQEAAAABwgEQAAAAAcMBAgAAAAHEAQgAAAABxQECAAAAAcYBAgAAAAHHAQEAAAAByAEBAAAAAQgNAACwAwAgmQEBAAAAAZ4BQAAAAAGfAUAAAAABvwEBAAAAAcoBAQAAAAHLAQEAAAABzQEAAADNAQICAAAAAQAgGgAAwAMAIAOZAQEAAAABrAEBAAAAAa0BAgAAAAEDAAAAIAAgGgAAwAMAIBsAAMUDACAKAAAAIAAgDQAAnQMAIBMAAMUDACCZAQEAowIAIZ4BQAClAgAhnwFAAKUCACG_AQEAowIAIcoBAQCjAgAhywEBAKMCACHNAQAAmwPNASIIDQAAnQMAIJkBAQCjAgAhngFAAKUCACGfAUAApQIAIb8BAQCjAgAhygEBAKMCACHLAQEAowIAIc0BAACbA80BIhAHAACXAwAgDAAAjgMAIJkBAQAAAAGeAUAAAAABnwFAAAAAAa4BEAAAAAG_AQEAAAABwQEBAAAAAcIBEAAAAAHDAQIAAAABxAEIAAAAAcUBAgAAAAHGAQIAAAABxwEBAAAAAcgBAQAAAAHJAQEAAAABAgAAAA0AIBoAAMYDACADAQAA4wIAIJkBAQAAAAGvAQEAAAABAgAAAGYAIBoAAMgDACADAAAACwAgGgAAxgMAIBsAAMwDACASAAAACwAgBwAAlgMAIAwAAPkCACATAADMAwAgmQEBAKMCACGeAUAApQIAIZ8BQAClAgAhrgEQAKwCACG_AQEAowIAIcEBAQCjAgAhwgEQAPUCACHDAQIAqwIAIcQBCAD2AgAhxQECAKsCACHGAQIAqwIAIccBAQC4AgAhyAEBALgCACHJAQEAuAIAIRAHAACWAwAgDAAA-QIAIJkBAQCjAgAhngFAAKUCACGfAUAApQIAIa4BEACsAgAhvwEBAKMCACHBAQEAowIAIcIBEAD1AgAhwwECAKsCACHEAQgA9gIAIcUBAgCrAgAhxgECAKsCACHHAQEAuAIAIcgBAQC4AgAhyQEBALgCACEDAAAAAwAgGgAAyAMAIBsAAM8DACAFAAAAAwAgAQAA1QIAIBMAAM8DACCZAQEAowIAIa8BAQCjAgAhAwEAANUCACCZAQEAowIAIa8BAQCjAgAhCAQAAK8DACCZAQEAAAABngFAAAAAAZ8BQAAAAAG_AQEAAAABygEBAAAAAcsBAQAAAAHNAQAAAM0BAgIAAAABACAaAADQAwAgBJkBAQAAAAGsAQEAAAABrQECAAAAAa4BEAAAAAEDAAAAIAAgGgAA0AMAIBsAANUDACAKAAAAIAAgBAAAnAMAIBMAANUDACCZAQEAowIAIZ4BQAClAgAhnwFAAKUCACG_AQEAowIAIcoBAQCjAgAhywEBAKMCACHNAQAAmwPNASIIBAAAnAMAIJkBAQCjAgAhngFAAKUCACGfAUAApQIAIb8BAQCjAgAhygEBAKMCACHLAQEAowIAIc0BAACbA80BIhAHAACXAwAgCAAAjQMAIJkBAQAAAAGeAUAAAAABnwFAAAAAAa4BEAAAAAG_AQEAAAABwQEBAAAAAcIBEAAAAAHDAQIAAAABxAEIAAAAAcUBAgAAAAHGAQIAAAABxwEBAAAAAcgBAQAAAAHJAQEAAAABAgAAAA0AIBoAANYDACAJAQAAxwIAIJkBAQAAAAGeAUAAAAABnwFAAAAAAa8BAQAAAAGxAQAAALEBArIBEAAAAAGzAQEAAAABtAGAAAAAAQIAAAAcACAaAADYAwAgAwAAAAsAIBoAANYDACAbAADcAwAgEgAAAAsAIAcAAJYDACAIAAD4AgAgEwAA3AMAIJkBAQCjAgAhngFAAKUCACGfAUAApQIAIa4BEACsAgAhvwEBAKMCACHBAQEAowIAIcIBEAD1AgAhwwECAKsCACHEAQgA9gIAIcUBAgCrAgAhxgECAKsCACHHAQEAuAIAIcgBAQC4AgAhyQEBALgCACEQBwAAlgMAIAgAAPgCACCZAQEAowIAIZ4BQAClAgAhnwFAAKUCACGuARAArAIAIb8BAQCjAgAhwQEBAKMCACHCARAA9QIAIcMBAgCrAgAhxAEIAPYCACHFAQIAqwIAIcYBAgCrAgAhxwEBALgCACHIAQEAuAIAIckBAQC4AgAhAwAAABoAIBoAANgDACAbAADfAwAgCwAAABoAIAEAALkCACATAADfAwAgmQEBAKMCACGeAUAApQIAIZ8BQAClAgAhrwEBAKMCACGxAQAAtwKxASKyARAArAIAIbMBAQC4AgAhtAGAAAAAAQkBAAC5AgAgmQEBAKMCACGeAUAApQIAIZ8BQAClAgAhrwEBAKMCACGxAQAAtwKxASKyARAArAIAIbMBAQC4AgAhtAGAAAAAAQMEBAIGAAwNHQgDAQABBgALCQgDAgQAAgsABAQGAAoHCgUIEAMMFAcCBQ4EBgAGAQUPAAIKAAgLAAQDAQABBgAJCRUHAQkWAAIIFwAMGAABCRkAAQ0eAAAAAAMGABEgABIhABMAAAADBgARIAASIQATAQdABQEHRgUFBgAYIAAbIQAcMgAZMwAaAAAAAAAFBgAYIAAbIQAcMgAZMwAaAAADBgAhIAAiIQAjAAAAAwYAISAAIiEAIwEBAAEBAQABAwYAKCAAKSEAKgAAAAMGACggACkhACoCBAACCwAEAgQAAgsABAUGAC8gADIhADMyADAzADEAAAAAAAUGAC8gADIhADMyADAzADEBAQABAQEAAQUGADggADshADwyADkzADoAAAAAAAUGADggADshADwyADkzADoCCgAICwAEAgoACAsABAUGAEEgAEQhAEUyAEIzAEMAAAAAAAUGAEEgAEQhAEUyAEIzAEMAAAADBgBLIABMIQBNAAAAAwYASyAATCEATQ4CAQ8fARAiAREjARIkARQmARUoDRYpDhcrARgtDRkuDxwvAR0wAR4xDSI0ECM1FCQ2BCU3BCY4BCc5BCg6BCk8BCo-DSs_FSxCBC1EDS5FFi9HBDBIBDFJDTRMFzVNHTZPBTdQBThSBTlTBTpUBTtWBTxYDT1ZHj5bBT9dDUBeH0FfBUJgBUNhDURkIEVlJEZnAkdoAkhqAklrAkpsAktuAkxwDU1xJU5zAk91DVB2JlF3AlJ4AlN5DVR8J1V9K1Z-A1d_A1iAAQNZgQEDWoIBA1uEAQNchgENXYcBLF6JAQNfiwENYIwBLWGNAQNijgEDY48BDWSSAS5lkwE0ZpQBCGeVAQholgEIaZcBCGqYAQhrmgEIbJwBDW2dATVunwEIb6EBDXCiATZxowEIcqQBCHOlAQ10qAE3dakBPXaqAQd3qwEHeKwBB3mtAQd6rgEHe7ABB3yyAQ19swE-frUBB3-3AQ2AAbgBP4EBuQEHggG6AQeDAbsBDYQBvgFAhQG_AUaGAcEBR4cBwgFHiAHFAUeJAcYBR4oBxwFHiwHJAUeMAcsBDY0BzAFIjgHOAUePAdABDZAB0QFJkQHSAUeSAdMBR5MB1AENlAHXAUqVAdgBTg"
    };
    config.compilerWasm = {
      getRuntime: /* @__PURE__ */ __name(async () => require_query_compiler_fast_bg(), "getRuntime"),
      getQueryCompilerWasmModule: /* @__PURE__ */ __name(async () => {
        const loader = (await Promise.resolve().then(() => (init_wasm_worker_loader(), wasm_worker_loader_exports))).default;
        const compiler = (await loader).default;
        return compiler;
      }, "getQueryCompilerWasmModule"),
      importName: "./query_compiler_fast_bg.js"
    };
    if (typeof globalThis !== "undefined" && globalThis["DEBUG"] || typeof process !== "undefined" && process.env && process.env.DEBUG || void 0) {
      Debug2.enable(typeof globalThis !== "undefined" && globalThis["DEBUG"] || typeof process !== "undefined" && process.env && process.env.DEBUG || void 0);
    }
    var PrismaClient = getPrismaClient2(config);
    exports.PrismaClient = PrismaClient;
    Object.assign(exports, Prisma);
  }
});

// node_modules/.prisma/client/default.js
var require_default = __commonJS({
  "node_modules/.prisma/client/default.js"(exports, module) {
    init_modules_watch_stub();
    module.exports = { ...require_edge() };
  }
});

// node_modules/@prisma/client/default.js
var require_default2 = __commonJS({
  "node_modules/@prisma/client/default.js"(exports, module) {
    init_modules_watch_stub();
    module.exports = {
      ...require_default()
    };
  }
});

// node_modules/@prisma/debug/dist/index.js
var require_dist2 = __commonJS({
  "node_modules/@prisma/debug/dist/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = /* @__PURE__ */ __name((target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    }, "__export");
    var __copyProps2 = /* @__PURE__ */ __name((to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: /* @__PURE__ */ __name(() => from[key], "get"), enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    }, "__copyProps");
    var __toCommonJS = /* @__PURE__ */ __name((mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod), "__toCommonJS");
    var index_exports = {};
    __export2(index_exports, {
      Debug: /* @__PURE__ */ __name(() => Debug2, "Debug"),
      clearLogs: /* @__PURE__ */ __name(() => clearLogs, "clearLogs"),
      default: /* @__PURE__ */ __name(() => index_default, "default"),
      getLogs: /* @__PURE__ */ __name(() => getLogs, "getLogs")
    });
    module.exports = __toCommonJS(index_exports);
    var colors_exports = {};
    __export2(colors_exports, {
      $: /* @__PURE__ */ __name(() => $, "$"),
      bgBlack: /* @__PURE__ */ __name(() => bgBlack, "bgBlack"),
      bgBlue: /* @__PURE__ */ __name(() => bgBlue, "bgBlue"),
      bgCyan: /* @__PURE__ */ __name(() => bgCyan, "bgCyan"),
      bgGreen: /* @__PURE__ */ __name(() => bgGreen, "bgGreen"),
      bgMagenta: /* @__PURE__ */ __name(() => bgMagenta, "bgMagenta"),
      bgRed: /* @__PURE__ */ __name(() => bgRed, "bgRed"),
      bgWhite: /* @__PURE__ */ __name(() => bgWhite, "bgWhite"),
      bgYellow: /* @__PURE__ */ __name(() => bgYellow, "bgYellow"),
      black: /* @__PURE__ */ __name(() => black, "black"),
      blue: /* @__PURE__ */ __name(() => blue, "blue"),
      bold: /* @__PURE__ */ __name(() => bold, "bold"),
      cyan: /* @__PURE__ */ __name(() => cyan, "cyan"),
      dim: /* @__PURE__ */ __name(() => dim, "dim"),
      gray: /* @__PURE__ */ __name(() => gray, "gray"),
      green: /* @__PURE__ */ __name(() => green, "green"),
      grey: /* @__PURE__ */ __name(() => grey, "grey"),
      hidden: /* @__PURE__ */ __name(() => hidden, "hidden"),
      inverse: /* @__PURE__ */ __name(() => inverse, "inverse"),
      italic: /* @__PURE__ */ __name(() => italic, "italic"),
      magenta: /* @__PURE__ */ __name(() => magenta, "magenta"),
      red: /* @__PURE__ */ __name(() => red, "red"),
      reset: /* @__PURE__ */ __name(() => reset, "reset"),
      strikethrough: /* @__PURE__ */ __name(() => strikethrough, "strikethrough"),
      underline: /* @__PURE__ */ __name(() => underline, "underline"),
      white: /* @__PURE__ */ __name(() => white, "white"),
      yellow: /* @__PURE__ */ __name(() => yellow, "yellow")
    });
    var FORCE_COLOR;
    var NODE_DISABLE_COLORS;
    var NO_COLOR;
    var TERM;
    var isTTY = true;
    if (typeof process !== "undefined") {
      ({ FORCE_COLOR, NODE_DISABLE_COLORS, NO_COLOR, TERM } = process.env || {});
      isTTY = process.stdout && process.stdout.isTTY;
    }
    var $ = {
      enabled: !NODE_DISABLE_COLORS && NO_COLOR == null && TERM !== "dumb" && (FORCE_COLOR != null && FORCE_COLOR !== "0" || isTTY)
    };
    function init(x, y) {
      let rgx = new RegExp(`\\x1b\\[${y}m`, "g");
      let open = `\x1B[${x}m`, close = `\x1B[${y}m`;
      return function(txt) {
        if (!$.enabled || txt == null) return txt;
        return open + (!!~("" + txt).indexOf(close) ? txt.replace(rgx, close + open) : txt) + close;
      };
    }
    __name(init, "init");
    var reset = init(0, 0);
    var bold = init(1, 22);
    var dim = init(2, 22);
    var italic = init(3, 23);
    var underline = init(4, 24);
    var inverse = init(7, 27);
    var hidden = init(8, 28);
    var strikethrough = init(9, 29);
    var black = init(30, 39);
    var red = init(31, 39);
    var green = init(32, 39);
    var yellow = init(33, 39);
    var blue = init(34, 39);
    var magenta = init(35, 39);
    var cyan = init(36, 39);
    var white = init(37, 39);
    var gray = init(90, 39);
    var grey = init(90, 39);
    var bgBlack = init(40, 49);
    var bgRed = init(41, 49);
    var bgGreen = init(42, 49);
    var bgYellow = init(43, 49);
    var bgBlue = init(44, 49);
    var bgMagenta = init(45, 49);
    var bgCyan = init(46, 49);
    var bgWhite = init(47, 49);
    var MAX_ARGS_HISTORY = 100;
    var COLORS = ["green", "yellow", "blue", "magenta", "cyan", "red"];
    var argsHistory = [];
    var lastTimestamp = Date.now();
    var lastColor = 0;
    var processEnv = typeof process !== "undefined" ? process.env : {};
    globalThis.DEBUG ??= processEnv.DEBUG ?? "";
    globalThis.DEBUG_COLORS ??= processEnv.DEBUG_COLORS ? processEnv.DEBUG_COLORS === "true" : true;
    var topProps = {
      enable(namespace) {
        if (typeof namespace === "string") {
          globalThis.DEBUG = namespace;
        }
      },
      disable() {
        const prev = globalThis.DEBUG;
        globalThis.DEBUG = "";
        return prev;
      },
      // this is the core logic to check if logging should happen or not
      enabled(namespace) {
        const listenedNamespaces = globalThis.DEBUG.split(",").map((s) => {
          return s.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
        });
        const isListened = listenedNamespaces.some((listenedNamespace) => {
          if (listenedNamespace === "" || listenedNamespace[0] === "-") return false;
          return namespace.match(RegExp(listenedNamespace.split("*").join(".*") + "$"));
        });
        const isExcluded = listenedNamespaces.some((listenedNamespace) => {
          if (listenedNamespace === "" || listenedNamespace[0] !== "-") return false;
          return namespace.match(RegExp(listenedNamespace.slice(1).split("*").join(".*") + "$"));
        });
        return isListened && !isExcluded;
      },
      log: /* @__PURE__ */ __name((...args) => {
        const [namespace, format, ...rest] = args;
        const logWithFormatting = console.warn ?? console.log;
        logWithFormatting(`${namespace} ${format}`, ...rest);
      }, "log"),
      formatters: {}
      // not implemented
    };
    function debugCreate(namespace) {
      const instanceProps = {
        color: COLORS[lastColor++ % COLORS.length],
        enabled: topProps.enabled(namespace),
        namespace,
        log: topProps.log,
        extend: /* @__PURE__ */ __name(() => {
        }, "extend")
        // not implemented
      };
      const debugCall = /* @__PURE__ */ __name((...args) => {
        const { enabled, namespace: namespace2, color, log } = instanceProps;
        if (args.length !== 0) {
          argsHistory.push([namespace2, ...args]);
        }
        if (argsHistory.length > MAX_ARGS_HISTORY) {
          argsHistory.shift();
        }
        if (topProps.enabled(namespace2) || enabled) {
          const stringArgs = args.map((arg) => {
            if (typeof arg === "string") {
              return arg;
            }
            return safeStringify(arg);
          });
          const ms = `+${Date.now() - lastTimestamp}ms`;
          lastTimestamp = Date.now();
          if (globalThis.DEBUG_COLORS) {
            log(colors_exports[color](bold(namespace2)), ...stringArgs, colors_exports[color](ms));
          } else {
            log(namespace2, ...stringArgs, ms);
          }
        }
      }, "debugCall");
      return new Proxy(debugCall, {
        get: /* @__PURE__ */ __name((_, prop) => instanceProps[prop], "get"),
        set: /* @__PURE__ */ __name((_, prop, value) => instanceProps[prop] = value, "set")
      });
    }
    __name(debugCreate, "debugCreate");
    var Debug2 = new Proxy(debugCreate, {
      get: /* @__PURE__ */ __name((_, prop) => topProps[prop], "get"),
      set: /* @__PURE__ */ __name((_, prop, value) => topProps[prop] = value, "set")
    });
    function safeStringify(value, indent = 2) {
      const cache = /* @__PURE__ */ new Set();
      return JSON.stringify(
        value,
        (key, value2) => {
          if (typeof value2 === "object" && value2 !== null) {
            if (cache.has(value2)) {
              return `[Circular *]`;
            }
            cache.add(value2);
          } else if (typeof value2 === "bigint") {
            return value2.toString();
          }
          return value2;
        },
        indent
      );
    }
    __name(safeStringify, "safeStringify");
    function getLogs(numChars = 7500) {
      const logs = argsHistory.map(([namespace, ...args]) => {
        return `${namespace} ${args.map((arg) => {
          if (typeof arg === "string") {
            return arg;
          } else {
            return JSON.stringify(arg);
          }
        }).join(" ")}`;
      }).join("\n");
      if (logs.length < numChars) {
        return logs;
      }
      return logs.slice(-numChars);
    }
    __name(getLogs, "getLogs");
    function clearLogs() {
      argsHistory.length = 0;
    }
    __name(clearLogs, "clearLogs");
    var index_default = Debug2;
  }
});

// node_modules/@prisma/driver-adapter-utils/dist/index.js
var require_dist3 = __commonJS({
  "node_modules/@prisma/driver-adapter-utils/dist/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = /* @__PURE__ */ __name((target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
    }, "__export");
    var __copyProps2 = /* @__PURE__ */ __name((to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: /* @__PURE__ */ __name(() => from[key], "get"), enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    }, "__copyProps");
    var __toCommonJS = /* @__PURE__ */ __name((mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod), "__toCommonJS");
    var index_exports = {};
    __export2(index_exports, {
      ColumnTypeEnum: /* @__PURE__ */ __name(() => ColumnTypeEnum, "ColumnTypeEnum"),
      Debug: /* @__PURE__ */ __name(() => import_debug.Debug, "Debug"),
      DriverAdapterError: /* @__PURE__ */ __name(() => DriverAdapterError, "DriverAdapterError"),
      bindAdapter: /* @__PURE__ */ __name(() => bindAdapter, "bindAdapter"),
      bindMigrationAwareSqlAdapterFactory: /* @__PURE__ */ __name(() => bindMigrationAwareSqlAdapterFactory, "bindMigrationAwareSqlAdapterFactory"),
      bindSqlAdapterFactory: /* @__PURE__ */ __name(() => bindSqlAdapterFactory, "bindSqlAdapterFactory"),
      err: /* @__PURE__ */ __name(() => err, "err"),
      isDriverAdapterError: /* @__PURE__ */ __name(() => isDriverAdapterError, "isDriverAdapterError"),
      mockAdapter: /* @__PURE__ */ __name(() => mockAdapter, "mockAdapter"),
      mockAdapterErrors: /* @__PURE__ */ __name(() => mockAdapterErrors, "mockAdapterErrors"),
      mockAdapterFactory: /* @__PURE__ */ __name(() => mockAdapterFactory, "mockAdapterFactory"),
      mockMigrationAwareAdapterFactory: /* @__PURE__ */ __name(() => mockMigrationAwareAdapterFactory, "mockMigrationAwareAdapterFactory"),
      ok: /* @__PURE__ */ __name(() => ok, "ok")
    });
    module.exports = __toCommonJS(index_exports);
    var import_debug = require_dist2();
    var DriverAdapterError = class extends Error {
      static {
        __name(this, "DriverAdapterError");
      }
      name = "DriverAdapterError";
      cause;
      constructor(payload) {
        super(typeof payload["message"] === "string" ? payload["message"] : payload.kind);
        this.cause = payload;
      }
    };
    function isDriverAdapterError(error) {
      return error["name"] === "DriverAdapterError" && typeof error["cause"] === "object";
    }
    __name(isDriverAdapterError, "isDriverAdapterError");
    function ok(value) {
      return {
        ok: true,
        value,
        map(fn) {
          return ok(fn(value));
        },
        flatMap(fn) {
          return fn(value);
        }
      };
    }
    __name(ok, "ok");
    function err(error) {
      return {
        ok: false,
        error,
        map() {
          return err(error);
        },
        flatMap() {
          return err(error);
        }
      };
    }
    __name(err, "err");
    var debug = (0, import_debug.Debug)("driver-adapter-utils");
    var ErrorRegistryInternal = class {
      static {
        __name(this, "ErrorRegistryInternal");
      }
      registeredErrors = [];
      consumeError(id) {
        return this.registeredErrors[id];
      }
      registerNewError(error) {
        let i = 0;
        while (this.registeredErrors[i] !== void 0) {
          i++;
        }
        this.registeredErrors[i] = { error };
        return i;
      }
    };
    function copySymbolsFromSource(source, target) {
      const symbols = Object.getOwnPropertySymbols(source);
      const symbolObject = Object.fromEntries(symbols.map((symbol) => [symbol, true]));
      Object.assign(target, symbolObject);
    }
    __name(copySymbolsFromSource, "copySymbolsFromSource");
    var bindMigrationAwareSqlAdapterFactory = /* @__PURE__ */ __name((adapterFactory) => {
      const errorRegistry = new ErrorRegistryInternal();
      const boundFactory = {
        adapterName: adapterFactory.adapterName,
        provider: adapterFactory.provider,
        errorRegistry,
        connect: /* @__PURE__ */ __name(async (...args) => {
          const ctx = await wrapAsync(errorRegistry, adapterFactory.connect.bind(adapterFactory))(...args);
          return ctx.map((ctx2) => bindAdapter(ctx2, errorRegistry));
        }, "connect"),
        connectToShadowDb: /* @__PURE__ */ __name(async (...args) => {
          const ctx = await wrapAsync(errorRegistry, adapterFactory.connectToShadowDb.bind(adapterFactory))(...args);
          return ctx.map((ctx2) => bindAdapter(ctx2, errorRegistry));
        }, "connectToShadowDb")
      };
      copySymbolsFromSource(adapterFactory, boundFactory);
      return boundFactory;
    }, "bindMigrationAwareSqlAdapterFactory");
    var bindSqlAdapterFactory = /* @__PURE__ */ __name((adapterFactory) => {
      const errorRegistry = new ErrorRegistryInternal();
      const boundFactory = {
        adapterName: adapterFactory.adapterName,
        provider: adapterFactory.provider,
        errorRegistry,
        connect: /* @__PURE__ */ __name(async (...args) => {
          const ctx = await wrapAsync(errorRegistry, adapterFactory.connect.bind(adapterFactory))(...args);
          return ctx.map((ctx2) => bindAdapter(ctx2, errorRegistry));
        }, "connect")
      };
      copySymbolsFromSource(adapterFactory, boundFactory);
      return boundFactory;
    }, "bindSqlAdapterFactory");
    var bindAdapter = /* @__PURE__ */ __name((adapter, errorRegistry = new ErrorRegistryInternal()) => {
      const boundAdapter = {
        adapterName: adapter.adapterName,
        errorRegistry,
        queryRaw: wrapAsync(errorRegistry, adapter.queryRaw.bind(adapter)),
        executeRaw: wrapAsync(errorRegistry, adapter.executeRaw.bind(adapter)),
        executeScript: wrapAsync(errorRegistry, adapter.executeScript.bind(adapter)),
        dispose: wrapAsync(errorRegistry, adapter.dispose.bind(adapter)),
        provider: adapter.provider,
        startTransaction: /* @__PURE__ */ __name(async (...args) => {
          const ctx = await wrapAsync(errorRegistry, adapter.startTransaction.bind(adapter))(...args);
          return ctx.map((ctx2) => bindTransaction(errorRegistry, ctx2));
        }, "startTransaction")
      };
      if (adapter.getConnectionInfo) {
        boundAdapter.getConnectionInfo = wrapSync(errorRegistry, adapter.getConnectionInfo.bind(adapter));
      }
      return boundAdapter;
    }, "bindAdapter");
    var bindTransaction = /* @__PURE__ */ __name((errorRegistry, transaction) => {
      const boundTransaction = {
        adapterName: transaction.adapterName,
        provider: transaction.provider,
        options: transaction.options,
        queryRaw: wrapAsync(errorRegistry, transaction.queryRaw.bind(transaction)),
        executeRaw: wrapAsync(errorRegistry, transaction.executeRaw.bind(transaction)),
        commit: wrapAsync(errorRegistry, transaction.commit.bind(transaction)),
        rollback: wrapAsync(errorRegistry, transaction.rollback.bind(transaction))
      };
      if (transaction.createSavepoint) {
        boundTransaction.createSavepoint = wrapAsync(errorRegistry, transaction.createSavepoint.bind(transaction));
      }
      if (transaction.rollbackToSavepoint) {
        boundTransaction.rollbackToSavepoint = wrapAsync(errorRegistry, transaction.rollbackToSavepoint.bind(transaction));
      }
      if (transaction.releaseSavepoint) {
        boundTransaction.releaseSavepoint = wrapAsync(errorRegistry, transaction.releaseSavepoint.bind(transaction));
      }
      return boundTransaction;
    }, "bindTransaction");
    function wrapAsync(registry, fn) {
      return async (...args) => {
        try {
          return ok(await fn(...args));
        } catch (error) {
          debug("[error@wrapAsync]", error);
          if (isDriverAdapterError(error)) {
            return err(error.cause);
          }
          const id = registry.registerNewError(error);
          return err({ kind: "GenericJs", id });
        }
      };
    }
    __name(wrapAsync, "wrapAsync");
    function wrapSync(registry, fn) {
      return (...args) => {
        try {
          return ok(fn(...args));
        } catch (error) {
          debug("[error@wrapSync]", error);
          if (isDriverAdapterError(error)) {
            return err(error.cause);
          }
          const id = registry.registerNewError(error);
          return err({ kind: "GenericJs", id });
        }
      };
    }
    __name(wrapSync, "wrapSync");
    var ColumnTypeEnum = {
      // Scalars
      Int32: 0,
      Int64: 1,
      Float: 2,
      Double: 3,
      Numeric: 4,
      Boolean: 5,
      Character: 6,
      Text: 7,
      Date: 8,
      Time: 9,
      DateTime: 10,
      Json: 11,
      Enum: 12,
      Bytes: 13,
      Set: 14,
      Uuid: 15,
      // Arrays
      Int32Array: 64,
      Int64Array: 65,
      FloatArray: 66,
      DoubleArray: 67,
      NumericArray: 68,
      BooleanArray: 69,
      CharacterArray: 70,
      TextArray: 71,
      DateArray: 72,
      TimeArray: 73,
      DateTimeArray: 74,
      JsonArray: 75,
      EnumArray: 76,
      BytesArray: 77,
      UuidArray: 78,
      // Custom
      UnknownNumber: 128
    };
    var mockAdapterErrors = {
      queryRaw: new Error("Not implemented: queryRaw"),
      executeRaw: new Error("Not implemented: executeRaw"),
      startTransaction: new Error("Not implemented: startTransaction"),
      executeScript: new Error("Not implemented: executeScript"),
      dispose: new Error("Not implemented: dispose")
    };
    function mockAdapter(provider) {
      return {
        provider,
        adapterName: "@prisma/adapter-mock",
        queryRaw: /* @__PURE__ */ __name(() => Promise.reject(mockAdapterErrors.queryRaw), "queryRaw"),
        executeRaw: /* @__PURE__ */ __name(() => Promise.reject(mockAdapterErrors.executeRaw), "executeRaw"),
        startTransaction: /* @__PURE__ */ __name(() => Promise.reject(mockAdapterErrors.startTransaction), "startTransaction"),
        executeScript: /* @__PURE__ */ __name(() => Promise.reject(mockAdapterErrors.executeScript), "executeScript"),
        dispose: /* @__PURE__ */ __name(() => Promise.reject(mockAdapterErrors.dispose), "dispose"),
        [/* @__PURE__ */ Symbol.for("adapter.mockAdapter")]: true
      };
    }
    __name(mockAdapter, "mockAdapter");
    function mockAdapterFactory(provider) {
      return {
        provider,
        adapterName: "@prisma/adapter-mock",
        connect: /* @__PURE__ */ __name(() => Promise.resolve(mockAdapter(provider)), "connect"),
        [/* @__PURE__ */ Symbol.for("adapter.mockAdapterFactory")]: true
      };
    }
    __name(mockAdapterFactory, "mockAdapterFactory");
    function mockMigrationAwareAdapterFactory(provider) {
      return {
        provider,
        adapterName: "@prisma/adapter-mock",
        connect: /* @__PURE__ */ __name(() => Promise.resolve(mockAdapter(provider)), "connect"),
        connectToShadowDb: /* @__PURE__ */ __name(() => Promise.resolve(mockAdapter(provider)), "connectToShadowDb"),
        [/* @__PURE__ */ Symbol.for("adapter.mockMigrationAwareAdapterFactory")]: true
      };
    }
    __name(mockMigrationAwareAdapterFactory, "mockMigrationAwareAdapterFactory");
  }
});

// node-built-in-modules:events
import libDefault from "events";
var require_events = __commonJS({
  "node-built-in-modules:events"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault;
  }
});

// node_modules/pg-types/node_modules/postgres-array/index.js
var require_postgres_array = __commonJS({
  "node_modules/pg-types/node_modules/postgres-array/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    exports.parse = function(source, transform) {
      return new ArrayParser(source, transform).parse();
    };
    var ArrayParser = class _ArrayParser {
      static {
        __name(this, "ArrayParser");
      }
      constructor(source, transform) {
        this.source = source;
        this.transform = transform || identity;
        this.position = 0;
        this.entries = [];
        this.recorded = [];
        this.dimension = 0;
      }
      isEof() {
        return this.position >= this.source.length;
      }
      nextCharacter() {
        var character = this.source[this.position++];
        if (character === "\\") {
          return {
            value: this.source[this.position++],
            escaped: true
          };
        }
        return {
          value: character,
          escaped: false
        };
      }
      record(character) {
        this.recorded.push(character);
      }
      newEntry(includeEmpty) {
        var entry;
        if (this.recorded.length > 0 || includeEmpty) {
          entry = this.recorded.join("");
          if (entry === "NULL" && !includeEmpty) {
            entry = null;
          }
          if (entry !== null) entry = this.transform(entry);
          this.entries.push(entry);
          this.recorded = [];
        }
      }
      consumeDimensions() {
        if (this.source[0] === "[") {
          while (!this.isEof()) {
            var char = this.nextCharacter();
            if (char.value === "=") break;
          }
        }
      }
      parse(nested) {
        var character, parser, quote;
        this.consumeDimensions();
        while (!this.isEof()) {
          character = this.nextCharacter();
          if (character.value === "{" && !quote) {
            this.dimension++;
            if (this.dimension > 1) {
              parser = new _ArrayParser(this.source.substr(this.position - 1), this.transform);
              this.entries.push(parser.parse(true));
              this.position += parser.position - 2;
            }
          } else if (character.value === "}" && !quote) {
            this.dimension--;
            if (!this.dimension) {
              this.newEntry();
              if (nested) return this.entries;
            }
          } else if (character.value === '"' && !character.escaped) {
            if (quote) this.newEntry(true);
            quote = !quote;
          } else if (character.value === "," && !quote) {
            this.newEntry();
          } else {
            this.record(character.value);
          }
        }
        if (this.dimension !== 0) {
          throw new Error("array dimension not balanced");
        }
        return this.entries;
      }
    };
    function identity(value) {
      return value;
    }
    __name(identity, "identity");
  }
});

// node_modules/pg-types/lib/arrayParser.js
var require_arrayParser = __commonJS({
  "node_modules/pg-types/lib/arrayParser.js"(exports, module) {
    init_modules_watch_stub();
    var array = require_postgres_array();
    module.exports = {
      create: /* @__PURE__ */ __name(function(source, transform) {
        return {
          parse: /* @__PURE__ */ __name(function() {
            return array.parse(source, transform);
          }, "parse")
        };
      }, "create")
    };
  }
});

// node_modules/postgres-date/index.js
var require_postgres_date = __commonJS({
  "node_modules/postgres-date/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var DATE_TIME = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/;
    var DATE = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/;
    var TIME_ZONE = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/;
    var INFINITY = /^-?infinity$/;
    module.exports = /* @__PURE__ */ __name(function parseDate(isoDate) {
      if (INFINITY.test(isoDate)) {
        return Number(isoDate.replace("i", "I"));
      }
      var matches = DATE_TIME.exec(isoDate);
      if (!matches) {
        return getDate(isoDate) || null;
      }
      var isBC = !!matches[8];
      var year = parseInt(matches[1], 10);
      if (isBC) {
        year = bcYearToNegativeYear(year);
      }
      var month = parseInt(matches[2], 10) - 1;
      var day = matches[3];
      var hour = parseInt(matches[4], 10);
      var minute = parseInt(matches[5], 10);
      var second = parseInt(matches[6], 10);
      var ms = matches[7];
      ms = ms ? 1e3 * parseFloat(ms) : 0;
      var date;
      var offset = timeZoneOffset(isoDate);
      if (offset != null) {
        date = new Date(Date.UTC(year, month, day, hour, minute, second, ms));
        if (is0To99(year)) {
          date.setUTCFullYear(year);
        }
        if (offset !== 0) {
          date.setTime(date.getTime() - offset);
        }
      } else {
        date = new Date(year, month, day, hour, minute, second, ms);
        if (is0To99(year)) {
          date.setFullYear(year);
        }
      }
      return date;
    }, "parseDate");
    function getDate(isoDate) {
      var matches = DATE.exec(isoDate);
      if (!matches) {
        return;
      }
      var year = parseInt(matches[1], 10);
      var isBC = !!matches[4];
      if (isBC) {
        year = bcYearToNegativeYear(year);
      }
      var month = parseInt(matches[2], 10) - 1;
      var day = matches[3];
      var date = new Date(year, month, day);
      if (is0To99(year)) {
        date.setFullYear(year);
      }
      return date;
    }
    __name(getDate, "getDate");
    function timeZoneOffset(isoDate) {
      if (isoDate.endsWith("+00")) {
        return 0;
      }
      var zone = TIME_ZONE.exec(isoDate.split(" ")[1]);
      if (!zone) return;
      var type = zone[1];
      if (type === "Z") {
        return 0;
      }
      var sign = type === "-" ? -1 : 1;
      var offset = parseInt(zone[2], 10) * 3600 + parseInt(zone[3] || 0, 10) * 60 + parseInt(zone[4] || 0, 10);
      return offset * sign * 1e3;
    }
    __name(timeZoneOffset, "timeZoneOffset");
    function bcYearToNegativeYear(year) {
      return -(year - 1);
    }
    __name(bcYearToNegativeYear, "bcYearToNegativeYear");
    function is0To99(num) {
      return num >= 0 && num < 100;
    }
    __name(is0To99, "is0To99");
  }
});

// node_modules/xtend/mutable.js
var require_mutable = __commonJS({
  "node_modules/xtend/mutable.js"(exports, module) {
    init_modules_watch_stub();
    module.exports = extend;
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    function extend(target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i];
        for (var key in source) {
          if (hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }
      return target;
    }
    __name(extend, "extend");
  }
});

// node_modules/postgres-interval/index.js
var require_postgres_interval = __commonJS({
  "node_modules/postgres-interval/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var extend = require_mutable();
    module.exports = PostgresInterval;
    function PostgresInterval(raw2) {
      if (!(this instanceof PostgresInterval)) {
        return new PostgresInterval(raw2);
      }
      extend(this, parse(raw2));
    }
    __name(PostgresInterval, "PostgresInterval");
    var properties = ["seconds", "minutes", "hours", "days", "months", "years"];
    PostgresInterval.prototype.toPostgres = function() {
      var filtered = properties.filter(this.hasOwnProperty, this);
      if (this.milliseconds && filtered.indexOf("seconds") < 0) {
        filtered.push("seconds");
      }
      if (filtered.length === 0) return "0";
      return filtered.map(function(property) {
        var value = this[property] || 0;
        if (property === "seconds" && this.milliseconds) {
          value = (value + this.milliseconds / 1e3).toFixed(6).replace(/\.?0+$/, "");
        }
        return value + " " + property;
      }, this).join(" ");
    };
    var propertiesISOEquivalent = {
      years: "Y",
      months: "M",
      days: "D",
      hours: "H",
      minutes: "M",
      seconds: "S"
    };
    var dateProperties = ["years", "months", "days"];
    var timeProperties = ["hours", "minutes", "seconds"];
    PostgresInterval.prototype.toISOString = PostgresInterval.prototype.toISO = function() {
      var datePart = dateProperties.map(buildProperty, this).join("");
      var timePart = timeProperties.map(buildProperty, this).join("");
      return "P" + datePart + "T" + timePart;
      function buildProperty(property) {
        var value = this[property] || 0;
        if (property === "seconds" && this.milliseconds) {
          value = (value + this.milliseconds / 1e3).toFixed(6).replace(/0+$/, "");
        }
        return value + propertiesISOEquivalent[property];
      }
      __name(buildProperty, "buildProperty");
    };
    var NUMBER = "([+-]?\\d+)";
    var YEAR = NUMBER + "\\s+years?";
    var MONTH = NUMBER + "\\s+mons?";
    var DAY = NUMBER + "\\s+days?";
    var TIME = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?";
    var INTERVAL = new RegExp([YEAR, MONTH, DAY, TIME].map(function(regexString) {
      return "(" + regexString + ")?";
    }).join("\\s*"));
    var positions = {
      years: 2,
      months: 4,
      days: 6,
      hours: 9,
      minutes: 10,
      seconds: 11,
      milliseconds: 12
    };
    var negatives = ["hours", "minutes", "seconds", "milliseconds"];
    function parseMilliseconds(fraction) {
      var microseconds = fraction + "000000".slice(fraction.length);
      return parseInt(microseconds, 10) / 1e3;
    }
    __name(parseMilliseconds, "parseMilliseconds");
    function parse(interval) {
      if (!interval) return {};
      var matches = INTERVAL.exec(interval);
      var isNegative = matches[8] === "-";
      return Object.keys(positions).reduce(function(parsed, property) {
        var position = positions[property];
        var value = matches[position];
        if (!value) return parsed;
        value = property === "milliseconds" ? parseMilliseconds(value) : parseInt(value, 10);
        if (!value) return parsed;
        if (isNegative && ~negatives.indexOf(property)) {
          value *= -1;
        }
        parsed[property] = value;
        return parsed;
      }, {});
    }
    __name(parse, "parse");
  }
});

// node_modules/postgres-bytea/index.js
var require_postgres_bytea = __commonJS({
  "node_modules/postgres-bytea/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var bufferFrom = Buffer.from || Buffer;
    module.exports = /* @__PURE__ */ __name(function parseBytea(input) {
      if (/^\\x/.test(input)) {
        return bufferFrom(input.substr(2), "hex");
      }
      var output = "";
      var i = 0;
      while (i < input.length) {
        if (input[i] !== "\\") {
          output += input[i];
          ++i;
        } else {
          if (/[0-7]{3}/.test(input.substr(i + 1, 3))) {
            output += String.fromCharCode(parseInt(input.substr(i + 1, 3), 8));
            i += 4;
          } else {
            var backslashes = 1;
            while (i + backslashes < input.length && input[i + backslashes] === "\\") {
              backslashes++;
            }
            for (var k = 0; k < Math.floor(backslashes / 2); ++k) {
              output += "\\";
            }
            i += Math.floor(backslashes / 2) * 2;
          }
        }
      }
      return bufferFrom(output, "binary");
    }, "parseBytea");
  }
});

// node_modules/pg-types/lib/textParsers.js
var require_textParsers = __commonJS({
  "node_modules/pg-types/lib/textParsers.js"(exports, module) {
    init_modules_watch_stub();
    var array = require_postgres_array();
    var arrayParser = require_arrayParser();
    var parseDate = require_postgres_date();
    var parseInterval = require_postgres_interval();
    var parseByteA = require_postgres_bytea();
    function allowNull(fn) {
      return /* @__PURE__ */ __name(function nullAllowed(value) {
        if (value === null) return value;
        return fn(value);
      }, "nullAllowed");
    }
    __name(allowNull, "allowNull");
    function parseBool(value) {
      if (value === null) return value;
      return value === "TRUE" || value === "t" || value === "true" || value === "y" || value === "yes" || value === "on" || value === "1";
    }
    __name(parseBool, "parseBool");
    function parseBoolArray(value) {
      if (!value) return null;
      return array.parse(value, parseBool);
    }
    __name(parseBoolArray, "parseBoolArray");
    function parseBaseTenInt(string) {
      return parseInt(string, 10);
    }
    __name(parseBaseTenInt, "parseBaseTenInt");
    function parseIntegerArray(value) {
      if (!value) return null;
      return array.parse(value, allowNull(parseBaseTenInt));
    }
    __name(parseIntegerArray, "parseIntegerArray");
    function parseBigIntegerArray(value) {
      if (!value) return null;
      return array.parse(value, allowNull(function(entry) {
        return parseBigInteger(entry).trim();
      }));
    }
    __name(parseBigIntegerArray, "parseBigIntegerArray");
    var parsePointArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parsePoint(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parsePointArray");
    var parseFloatArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parseFloat(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parseFloatArray");
    var parseStringArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value);
      return p.parse();
    }, "parseStringArray");
    var parseDateArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parseDate(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parseDateArray");
    var parseIntervalArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parseInterval(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parseIntervalArray");
    var parseByteAArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      return array.parse(value, allowNull(parseByteA));
    }, "parseByteAArray");
    var parseInteger = /* @__PURE__ */ __name(function(value) {
      return parseInt(value, 10);
    }, "parseInteger");
    var parseBigInteger = /* @__PURE__ */ __name(function(value) {
      var valStr = String(value);
      if (/^\d+$/.test(valStr)) {
        return valStr;
      }
      return value;
    }, "parseBigInteger");
    var parseJsonArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      return array.parse(value, allowNull(JSON.parse));
    }, "parseJsonArray");
    var parsePoint = /* @__PURE__ */ __name(function(value) {
      if (value[0] !== "(") {
        return null;
      }
      value = value.substring(1, value.length - 1).split(",");
      return {
        x: parseFloat(value[0]),
        y: parseFloat(value[1])
      };
    }, "parsePoint");
    var parseCircle = /* @__PURE__ */ __name(function(value) {
      if (value[0] !== "<" && value[1] !== "(") {
        return null;
      }
      var point = "(";
      var radius = "";
      var pointParsed = false;
      for (var i = 2; i < value.length - 1; i++) {
        if (!pointParsed) {
          point += value[i];
        }
        if (value[i] === ")") {
          pointParsed = true;
          continue;
        } else if (!pointParsed) {
          continue;
        }
        if (value[i] === ",") {
          continue;
        }
        radius += value[i];
      }
      var result = parsePoint(point);
      result.radius = parseFloat(radius);
      return result;
    }, "parseCircle");
    var init = /* @__PURE__ */ __name(function(register) {
      register(20, parseBigInteger);
      register(21, parseInteger);
      register(23, parseInteger);
      register(26, parseInteger);
      register(700, parseFloat);
      register(701, parseFloat);
      register(16, parseBool);
      register(1082, parseDate);
      register(1114, parseDate);
      register(1184, parseDate);
      register(600, parsePoint);
      register(651, parseStringArray);
      register(718, parseCircle);
      register(1e3, parseBoolArray);
      register(1001, parseByteAArray);
      register(1005, parseIntegerArray);
      register(1007, parseIntegerArray);
      register(1028, parseIntegerArray);
      register(1016, parseBigIntegerArray);
      register(1017, parsePointArray);
      register(1021, parseFloatArray);
      register(1022, parseFloatArray);
      register(1231, parseFloatArray);
      register(1014, parseStringArray);
      register(1015, parseStringArray);
      register(1008, parseStringArray);
      register(1009, parseStringArray);
      register(1040, parseStringArray);
      register(1041, parseStringArray);
      register(1115, parseDateArray);
      register(1182, parseDateArray);
      register(1185, parseDateArray);
      register(1186, parseInterval);
      register(1187, parseIntervalArray);
      register(17, parseByteA);
      register(114, JSON.parse.bind(JSON));
      register(3802, JSON.parse.bind(JSON));
      register(199, parseJsonArray);
      register(3807, parseJsonArray);
      register(3907, parseStringArray);
      register(2951, parseStringArray);
      register(791, parseStringArray);
      register(1183, parseStringArray);
      register(1270, parseStringArray);
    }, "init");
    module.exports = {
      init
    };
  }
});

// node_modules/pg-int8/index.js
var require_pg_int8 = __commonJS({
  "node_modules/pg-int8/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var BASE = 1e6;
    function readInt8(buffer) {
      var high = buffer.readInt32BE(0);
      var low = buffer.readUInt32BE(4);
      var sign = "";
      if (high < 0) {
        high = ~high + (low === 0);
        low = ~low + 1 >>> 0;
        sign = "-";
      }
      var result = "";
      var carry;
      var t;
      var digits;
      var pad;
      var l;
      var i;
      {
        carry = high % BASE;
        high = high / BASE >>> 0;
        t = 4294967296 * carry + low;
        low = t / BASE >>> 0;
        digits = "" + (t - BASE * low);
        if (low === 0 && high === 0) {
          return sign + digits + result;
        }
        pad = "";
        l = 6 - digits.length;
        for (i = 0; i < l; i++) {
          pad += "0";
        }
        result = pad + digits + result;
      }
      {
        carry = high % BASE;
        high = high / BASE >>> 0;
        t = 4294967296 * carry + low;
        low = t / BASE >>> 0;
        digits = "" + (t - BASE * low);
        if (low === 0 && high === 0) {
          return sign + digits + result;
        }
        pad = "";
        l = 6 - digits.length;
        for (i = 0; i < l; i++) {
          pad += "0";
        }
        result = pad + digits + result;
      }
      {
        carry = high % BASE;
        high = high / BASE >>> 0;
        t = 4294967296 * carry + low;
        low = t / BASE >>> 0;
        digits = "" + (t - BASE * low);
        if (low === 0 && high === 0) {
          return sign + digits + result;
        }
        pad = "";
        l = 6 - digits.length;
        for (i = 0; i < l; i++) {
          pad += "0";
        }
        result = pad + digits + result;
      }
      {
        carry = high % BASE;
        t = 4294967296 * carry + low;
        digits = "" + t % BASE;
        return sign + digits + result;
      }
    }
    __name(readInt8, "readInt8");
    module.exports = readInt8;
  }
});

// node_modules/pg-types/lib/binaryParsers.js
var require_binaryParsers = __commonJS({
  "node_modules/pg-types/lib/binaryParsers.js"(exports, module) {
    init_modules_watch_stub();
    var parseInt64 = require_pg_int8();
    var parseBits = /* @__PURE__ */ __name(function(data, bits, offset, invert, callback) {
      offset = offset || 0;
      invert = invert || false;
      callback = callback || function(lastValue, newValue, bits2) {
        return lastValue * Math.pow(2, bits2) + newValue;
      };
      var offsetBytes = offset >> 3;
      var inv = /* @__PURE__ */ __name(function(value) {
        if (invert) {
          return ~value & 255;
        }
        return value;
      }, "inv");
      var mask = 255;
      var firstBits = 8 - offset % 8;
      if (bits < firstBits) {
        mask = 255 << 8 - bits & 255;
        firstBits = bits;
      }
      if (offset) {
        mask = mask >> offset % 8;
      }
      var result = 0;
      if (offset % 8 + bits >= 8) {
        result = callback(0, inv(data[offsetBytes]) & mask, firstBits);
      }
      var bytes = bits + offset >> 3;
      for (var i = offsetBytes + 1; i < bytes; i++) {
        result = callback(result, inv(data[i]), 8);
      }
      var lastBits = (bits + offset) % 8;
      if (lastBits > 0) {
        result = callback(result, inv(data[bytes]) >> 8 - lastBits, lastBits);
      }
      return result;
    }, "parseBits");
    var parseFloatFromBits = /* @__PURE__ */ __name(function(data, precisionBits, exponentBits) {
      var bias = Math.pow(2, exponentBits - 1) - 1;
      var sign = parseBits(data, 1);
      var exponent = parseBits(data, exponentBits, 1);
      if (exponent === 0) {
        return 0;
      }
      var precisionBitsCounter = 1;
      var parsePrecisionBits = /* @__PURE__ */ __name(function(lastValue, newValue, bits) {
        if (lastValue === 0) {
          lastValue = 1;
        }
        for (var i = 1; i <= bits; i++) {
          precisionBitsCounter /= 2;
          if ((newValue & 1 << bits - i) > 0) {
            lastValue += precisionBitsCounter;
          }
        }
        return lastValue;
      }, "parsePrecisionBits");
      var mantissa = parseBits(data, precisionBits, exponentBits + 1, false, parsePrecisionBits);
      if (exponent == Math.pow(2, exponentBits + 1) - 1) {
        if (mantissa === 0) {
          return sign === 0 ? Infinity : -Infinity;
        }
        return NaN;
      }
      return (sign === 0 ? 1 : -1) * Math.pow(2, exponent - bias) * mantissa;
    }, "parseFloatFromBits");
    var parseInt16 = /* @__PURE__ */ __name(function(value) {
      if (parseBits(value, 1) == 1) {
        return -1 * (parseBits(value, 15, 1, true) + 1);
      }
      return parseBits(value, 15, 1);
    }, "parseInt16");
    var parseInt32 = /* @__PURE__ */ __name(function(value) {
      if (parseBits(value, 1) == 1) {
        return -1 * (parseBits(value, 31, 1, true) + 1);
      }
      return parseBits(value, 31, 1);
    }, "parseInt32");
    var parseFloat32 = /* @__PURE__ */ __name(function(value) {
      return parseFloatFromBits(value, 23, 8);
    }, "parseFloat32");
    var parseFloat64 = /* @__PURE__ */ __name(function(value) {
      return parseFloatFromBits(value, 52, 11);
    }, "parseFloat64");
    var parseNumeric = /* @__PURE__ */ __name(function(value) {
      var sign = parseBits(value, 16, 32);
      if (sign == 49152) {
        return NaN;
      }
      var weight = Math.pow(1e4, parseBits(value, 16, 16));
      var result = 0;
      var digits = [];
      var ndigits = parseBits(value, 16);
      for (var i = 0; i < ndigits; i++) {
        result += parseBits(value, 16, 64 + 16 * i) * weight;
        weight /= 1e4;
      }
      var scale = Math.pow(10, parseBits(value, 16, 48));
      return (sign === 0 ? 1 : -1) * Math.round(result * scale) / scale;
    }, "parseNumeric");
    var parseDate = /* @__PURE__ */ __name(function(isUTC, value) {
      var sign = parseBits(value, 1);
      var rawValue = parseBits(value, 63, 1);
      var result = new Date((sign === 0 ? 1 : -1) * rawValue / 1e3 + 9466848e5);
      if (!isUTC) {
        result.setTime(result.getTime() + result.getTimezoneOffset() * 6e4);
      }
      result.usec = rawValue % 1e3;
      result.getMicroSeconds = function() {
        return this.usec;
      };
      result.setMicroSeconds = function(value2) {
        this.usec = value2;
      };
      result.getUTCMicroSeconds = function() {
        return this.usec;
      };
      return result;
    }, "parseDate");
    var parseArray = /* @__PURE__ */ __name(function(value) {
      var dim = parseBits(value, 32);
      var flags = parseBits(value, 32, 32);
      var elementType = parseBits(value, 32, 64);
      var offset = 96;
      var dims = [];
      for (var i = 0; i < dim; i++) {
        dims[i] = parseBits(value, 32, offset);
        offset += 32;
        offset += 32;
      }
      var parseElement = /* @__PURE__ */ __name(function(elementType2) {
        var length = parseBits(value, 32, offset);
        offset += 32;
        if (length == 4294967295) {
          return null;
        }
        var result;
        if (elementType2 == 23 || elementType2 == 20) {
          result = parseBits(value, length * 8, offset);
          offset += length * 8;
          return result;
        } else if (elementType2 == 25) {
          result = value.toString(this.encoding, offset >> 3, (offset += length << 3) >> 3);
          return result;
        } else {
          console.log("ERROR: ElementType not implemented: " + elementType2);
        }
      }, "parseElement");
      var parse = /* @__PURE__ */ __name(function(dimension, elementType2) {
        var array = [];
        var i2;
        if (dimension.length > 1) {
          var count = dimension.shift();
          for (i2 = 0; i2 < count; i2++) {
            array[i2] = parse(dimension, elementType2);
          }
          dimension.unshift(count);
        } else {
          for (i2 = 0; i2 < dimension[0]; i2++) {
            array[i2] = parseElement(elementType2);
          }
        }
        return array;
      }, "parse");
      return parse(dims, elementType);
    }, "parseArray");
    var parseText = /* @__PURE__ */ __name(function(value) {
      return value.toString("utf8");
    }, "parseText");
    var parseBool = /* @__PURE__ */ __name(function(value) {
      if (value === null) return null;
      return parseBits(value, 8) > 0;
    }, "parseBool");
    var init = /* @__PURE__ */ __name(function(register) {
      register(20, parseInt64);
      register(21, parseInt16);
      register(23, parseInt32);
      register(26, parseInt32);
      register(1700, parseNumeric);
      register(700, parseFloat32);
      register(701, parseFloat64);
      register(16, parseBool);
      register(1114, parseDate.bind(null, false));
      register(1184, parseDate.bind(null, true));
      register(1e3, parseArray);
      register(1007, parseArray);
      register(1016, parseArray);
      register(1008, parseArray);
      register(1009, parseArray);
      register(25, parseText);
    }, "init");
    module.exports = {
      init
    };
  }
});

// node_modules/pg-types/lib/builtins.js
var require_builtins = __commonJS({
  "node_modules/pg-types/lib/builtins.js"(exports, module) {
    init_modules_watch_stub();
    module.exports = {
      BOOL: 16,
      BYTEA: 17,
      CHAR: 18,
      INT8: 20,
      INT2: 21,
      INT4: 23,
      REGPROC: 24,
      TEXT: 25,
      OID: 26,
      TID: 27,
      XID: 28,
      CID: 29,
      JSON: 114,
      XML: 142,
      PG_NODE_TREE: 194,
      SMGR: 210,
      PATH: 602,
      POLYGON: 604,
      CIDR: 650,
      FLOAT4: 700,
      FLOAT8: 701,
      ABSTIME: 702,
      RELTIME: 703,
      TINTERVAL: 704,
      CIRCLE: 718,
      MACADDR8: 774,
      MONEY: 790,
      MACADDR: 829,
      INET: 869,
      ACLITEM: 1033,
      BPCHAR: 1042,
      VARCHAR: 1043,
      DATE: 1082,
      TIME: 1083,
      TIMESTAMP: 1114,
      TIMESTAMPTZ: 1184,
      INTERVAL: 1186,
      TIMETZ: 1266,
      BIT: 1560,
      VARBIT: 1562,
      NUMERIC: 1700,
      REFCURSOR: 1790,
      REGPROCEDURE: 2202,
      REGOPER: 2203,
      REGOPERATOR: 2204,
      REGCLASS: 2205,
      REGTYPE: 2206,
      UUID: 2950,
      TXID_SNAPSHOT: 2970,
      PG_LSN: 3220,
      PG_NDISTINCT: 3361,
      PG_DEPENDENCIES: 3402,
      TSVECTOR: 3614,
      TSQUERY: 3615,
      GTSVECTOR: 3642,
      REGCONFIG: 3734,
      REGDICTIONARY: 3769,
      JSONB: 3802,
      REGNAMESPACE: 4089,
      REGROLE: 4096
    };
  }
});

// node_modules/pg-types/index.js
var require_pg_types = __commonJS({
  "node_modules/pg-types/index.js"(exports) {
    init_modules_watch_stub();
    var textParsers = require_textParsers();
    var binaryParsers = require_binaryParsers();
    var arrayParser = require_arrayParser();
    var builtinTypes = require_builtins();
    exports.getTypeParser = getTypeParser;
    exports.setTypeParser = setTypeParser;
    exports.arrayParser = arrayParser;
    exports.builtins = builtinTypes;
    var typeParsers = {
      text: {},
      binary: {}
    };
    function noParse(val) {
      return String(val);
    }
    __name(noParse, "noParse");
    function getTypeParser(oid, format) {
      format = format || "text";
      if (!typeParsers[format]) {
        return noParse;
      }
      return typeParsers[format][oid] || noParse;
    }
    __name(getTypeParser, "getTypeParser");
    function setTypeParser(oid, format, parseFn) {
      if (typeof format == "function") {
        parseFn = format;
        format = "text";
      }
      typeParsers[format][oid] = parseFn;
    }
    __name(setTypeParser, "setTypeParser");
    textParsers.init(function(oid, converter) {
      typeParsers.text[oid] = converter;
    });
    binaryParsers.init(function(oid, converter) {
      typeParsers.binary[oid] = converter;
    });
  }
});

// node_modules/pg/lib/defaults.js
var require_defaults = __commonJS({
  "node_modules/pg/lib/defaults.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var user;
    try {
      user = process.platform === "win32" ? process.env.USERNAME : process.env.USER;
    } catch {
    }
    module.exports = {
      // database host. defaults to localhost
      host: "localhost",
      // database user's name
      user,
      // name of database to connect
      database: void 0,
      // database user's password
      password: null,
      // a Postgres connection string to be used instead of setting individual connection items
      // NOTE:  Setting this value will cause it to override any other value (such as database or user) defined
      // in the defaults object.
      connectionString: void 0,
      // database port
      port: 5432,
      // number of rows to return at a time from a prepared statement's
      // portal. 0 will return all rows at once
      rows: 0,
      // binary result mode
      binary: false,
      // Connection pool options - see https://github.com/brianc/node-pg-pool
      // number of connections to use in connection pool
      // 0 will disable connection pooling
      max: 10,
      // max milliseconds a client can go unused before it is removed
      // from the pool and destroyed
      idleTimeoutMillis: 3e4,
      client_encoding: "",
      ssl: false,
      // SSL negotiation style: 'postgres' (traditional SSLRequest) or 'direct'
      sslnegotiation: void 0,
      application_name: void 0,
      fallback_application_name: void 0,
      options: void 0,
      parseInputDatesAsUTC: false,
      // max milliseconds any query using this connection will execute for before timing out in error.
      // false=unlimited
      statement_timeout: false,
      // Abort any statement that waits longer than the specified duration in milliseconds while attempting to acquire a lock.
      // false=unlimited
      lock_timeout: false,
      // Terminate any session with an open transaction that has been idle for longer than the specified duration in milliseconds
      // false=unlimited
      idle_in_transaction_session_timeout: false,
      // max milliseconds to wait for query to complete (client side)
      query_timeout: false,
      connect_timeout: 0,
      keepalives: 1,
      keepalives_idle: 0
    };
    var pgTypes = require_pg_types();
    var parseBigInteger = pgTypes.getTypeParser(20, "text");
    var parseBigIntegerArray = pgTypes.getTypeParser(1016, "text");
    module.exports.__defineSetter__("parseInt8", function(val) {
      pgTypes.setTypeParser(20, "text", val ? pgTypes.getTypeParser(23, "text") : parseBigInteger);
      pgTypes.setTypeParser(1016, "text", val ? pgTypes.getTypeParser(1007, "text") : parseBigIntegerArray);
    });
  }
});

// node-built-in-modules:util
import libDefault2 from "util";
var require_util = __commonJS({
  "node-built-in-modules:util"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault2;
  }
});

// node-built-in-modules:util/types
import libDefault3 from "util/types";
var require_types = __commonJS({
  "node-built-in-modules:util/types"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault3;
  }
});

// node_modules/pg/lib/utils.js
var require_utils = __commonJS({
  "node_modules/pg/lib/utils.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var defaults = require_defaults();
    var nodeUtils = require_util();
    var { isDate } = require_types();
    var invalidDateDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Sending an invalid date to Postgres is deprecated and will throw an error in the next major version of pg. Ensure any Date object passed as a query parameter is valid.",
      "PG_INVALID_DATE"
    );
    function escapeElement(elementRepresentation) {
      const escaped = elementRepresentation.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      return '"' + escaped + '"';
    }
    __name(escapeElement, "escapeElement");
    function arrayString(val) {
      let result = "{";
      for (let i = 0; i < val.length; i++) {
        if (i > 0) {
          result += ",";
        }
        let item = val[i];
        if (item == null) {
          result += "NULL";
        } else if (Array.isArray(item)) {
          result += arrayString(item);
        } else if (ArrayBuffer.isView(item)) {
          if (!(item instanceof Buffer)) {
            item = Buffer.from(item.buffer, item.byteOffset, item.byteLength);
          }
          result += "\\\\x" + item.toString("hex");
        } else {
          result += escapeElement(prepareValue(item));
        }
      }
      result += "}";
      return result;
    }
    __name(arrayString, "arrayString");
    var prepareValue = /* @__PURE__ */ __name(function(val, seen) {
      if (val == null) {
        return null;
      }
      if (typeof val === "object") {
        if (val instanceof Buffer) {
          return val;
        }
        if (ArrayBuffer.isView(val)) {
          return Buffer.from(val.buffer, val.byteOffset, val.byteLength);
        }
        if (isDate(val)) {
          if (isNaN(val.getTime())) {
            invalidDateDeprecationNotice();
          }
          if (defaults.parseInputDatesAsUTC) {
            return dateToStringUTC(val);
          } else {
            return dateToString(val);
          }
        }
        if (Array.isArray(val)) {
          return arrayString(val);
        }
        return prepareObject(val, seen);
      }
      return val.toString();
    }, "prepareValue");
    function prepareObject(val, seen) {
      if (val && typeof val.toPostgres === "function") {
        seen = seen || [];
        if (seen.indexOf(val) !== -1) {
          throw new Error('circular reference detected while preparing "' + val + '" for query');
        }
        seen.push(val);
        return prepareValue(val.toPostgres(prepareValue), seen);
      }
      return JSON.stringify(val);
    }
    __name(prepareObject, "prepareObject");
    function dateToString(date) {
      let offset = -date.getTimezoneOffset();
      let year = date.getFullYear();
      const isBCYear = year < 1;
      if (isBCYear) year = Math.abs(year) + 1;
      let ret = String(year).padStart(4, "0") + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0") + "T" + String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0") + ":" + String(date.getSeconds()).padStart(2, "0") + "." + String(date.getMilliseconds()).padStart(3, "0");
      if (offset < 0) {
        ret += "-";
        offset *= -1;
      } else {
        ret += "+";
      }
      ret += String(Math.floor(offset / 60)).padStart(2, "0") + ":" + String(offset % 60).padStart(2, "0");
      if (isBCYear) ret += " BC";
      return ret;
    }
    __name(dateToString, "dateToString");
    function dateToStringUTC(date) {
      let year = date.getUTCFullYear();
      const isBCYear = year < 1;
      if (isBCYear) year = Math.abs(year) + 1;
      let ret = String(year).padStart(4, "0") + "-" + String(date.getUTCMonth() + 1).padStart(2, "0") + "-" + String(date.getUTCDate()).padStart(2, "0") + "T" + String(date.getUTCHours()).padStart(2, "0") + ":" + String(date.getUTCMinutes()).padStart(2, "0") + ":" + String(date.getUTCSeconds()).padStart(2, "0") + "." + String(date.getUTCMilliseconds()).padStart(3, "0");
      ret += "+00:00";
      if (isBCYear) ret += " BC";
      return ret;
    }
    __name(dateToStringUTC, "dateToStringUTC");
    function normalizeQueryConfig(config, values, callback) {
      config = typeof config === "string" ? { text: config } : cloneQueryConfig(config);
      if (values) {
        if (typeof values === "function") {
          config.callback = values;
        } else {
          config.values = values;
        }
      }
      if (callback) {
        config.callback = callback;
      }
      return config;
    }
    __name(normalizeQueryConfig, "normalizeQueryConfig");
    function cloneQueryConfig(config) {
      if (config == null) {
        return config;
      }
      return Object.defineProperties(Object.create(Object.getPrototypeOf(config)), Object.getOwnPropertyDescriptors(config));
    }
    __name(cloneQueryConfig, "cloneQueryConfig");
    var escapeIdentifier = /* @__PURE__ */ __name(function(str) {
      return '"' + str.replace(/"/g, '""') + '"';
    }, "escapeIdentifier");
    var escapeLiteral = /* @__PURE__ */ __name(function(str) {
      let hasBackslash = false;
      let escaped = "'";
      if (str == null) {
        return "''";
      }
      if (typeof str !== "string") {
        return "''";
      }
      for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (c === "'") {
          escaped += c + c;
        } else if (c === "\\") {
          escaped += c + c;
          hasBackslash = true;
        } else {
          escaped += c;
        }
      }
      escaped += "'";
      if (hasBackslash === true) {
        escaped = " E" + escaped;
      }
      return escaped;
    }, "escapeLiteral");
    module.exports = {
      prepareValue: /* @__PURE__ */ __name(function prepareValueWrapper(value) {
        return prepareValue(value);
      }, "prepareValueWrapper"),
      normalizeQueryConfig,
      escapeIdentifier,
      escapeLiteral
    };
  }
});

// node-built-in-modules:crypto
import libDefault4 from "crypto";
var require_crypto = __commonJS({
  "node-built-in-modules:crypto"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault4;
  }
});

// node_modules/pg/lib/crypto/utils.js
var require_utils2 = __commonJS({
  "node_modules/pg/lib/crypto/utils.js"(exports, module) {
    init_modules_watch_stub();
    var nodeCrypto2 = require_crypto();
    module.exports = {
      postgresMd5PasswordHash,
      randomBytes: randomBytes2,
      deriveKey,
      sha256,
      hashByName,
      hmacSha256,
      md5
    };
    var webCrypto = nodeCrypto2.webcrypto || globalThis.crypto;
    var subtleCrypto = webCrypto.subtle;
    var textEncoder = new TextEncoder();
    function randomBytes2(length) {
      return webCrypto.getRandomValues(Buffer.alloc(length));
    }
    __name(randomBytes2, "randomBytes");
    async function md5(string) {
      try {
        return nodeCrypto2.createHash("md5").update(string, "utf-8").digest("hex");
      } catch (e) {
        const data = typeof string === "string" ? textEncoder.encode(string) : string;
        const hash2 = await subtleCrypto.digest("MD5", data);
        return Array.from(new Uint8Array(hash2)).map((b) => b.toString(16).padStart(2, "0")).join("");
      }
    }
    __name(md5, "md5");
    async function postgresMd5PasswordHash(user, password, salt) {
      const inner = await md5(password + user);
      const outer = await md5(Buffer.concat([Buffer.from(inner), salt]));
      return "md5" + outer;
    }
    __name(postgresMd5PasswordHash, "postgresMd5PasswordHash");
    async function sha256(text) {
      return await subtleCrypto.digest("SHA-256", text);
    }
    __name(sha256, "sha256");
    async function hashByName(hashName, text) {
      return await subtleCrypto.digest(hashName, text);
    }
    __name(hashByName, "hashByName");
    async function hmacSha256(keyBuffer, msg) {
      const key = await subtleCrypto.importKey("raw", keyBuffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      return await subtleCrypto.sign("HMAC", key, textEncoder.encode(msg));
    }
    __name(hmacSha256, "hmacSha256");
    async function deriveKey(password, salt, iterations) {
      const key = await subtleCrypto.importKey("raw", textEncoder.encode(password), "PBKDF2", false, ["deriveBits"]);
      const params = { name: "PBKDF2", hash: "SHA-256", salt, iterations };
      return await subtleCrypto.deriveBits(params, key, 32 * 8, ["deriveBits"]);
    }
    __name(deriveKey, "deriveKey");
  }
});

// node_modules/pg/lib/crypto/cert-signatures.js
var require_cert_signatures = __commonJS({
  "node_modules/pg/lib/crypto/cert-signatures.js"(exports, module) {
    init_modules_watch_stub();
    function x509Error(msg, cert) {
      return new Error("SASL channel binding: " + msg + " when parsing public certificate " + cert.toString("base64"));
    }
    __name(x509Error, "x509Error");
    function readASN1Length(data, index) {
      let length = data[index++];
      if (length < 128) return { length, index };
      const lengthBytes = length & 127;
      if (lengthBytes > 4) throw x509Error("bad length", data);
      length = 0;
      for (let i = 0; i < lengthBytes; i++) {
        length = length << 8 | data[index++];
      }
      return { length, index };
    }
    __name(readASN1Length, "readASN1Length");
    function readASN1OID(data, index) {
      if (data[index++] !== 6) throw x509Error("non-OID data", data);
      const { length: OIDLength, index: indexAfterOIDLength } = readASN1Length(data, index);
      index = indexAfterOIDLength;
      const lastIndex = index + OIDLength;
      const byte1 = data[index++];
      let oid = (byte1 / 40 >> 0) + "." + byte1 % 40;
      while (index < lastIndex) {
        let value = 0;
        while (index < lastIndex) {
          const nextByte = data[index++];
          value = value << 7 | nextByte & 127;
          if (nextByte < 128) break;
        }
        oid += "." + value;
      }
      return { oid, index };
    }
    __name(readASN1OID, "readASN1OID");
    function expectASN1Seq(data, index) {
      if (data[index++] !== 48) throw x509Error("non-sequence data", data);
      return readASN1Length(data, index);
    }
    __name(expectASN1Seq, "expectASN1Seq");
    function signatureAlgorithmHashFromCertificate(data, index) {
      if (index === void 0) index = 0;
      index = expectASN1Seq(data, index).index;
      const { length: certInfoLength, index: indexAfterCertInfoLength } = expectASN1Seq(data, index);
      index = indexAfterCertInfoLength + certInfoLength;
      index = expectASN1Seq(data, index).index;
      const { oid, index: indexAfterOID } = readASN1OID(data, index);
      switch (oid) {
        // RSA
        case "1.2.840.113549.1.1.4":
          return "MD5";
        case "1.2.840.113549.1.1.5":
          return "SHA-1";
        case "1.2.840.113549.1.1.11":
          return "SHA-256";
        case "1.2.840.113549.1.1.12":
          return "SHA-384";
        case "1.2.840.113549.1.1.13":
          return "SHA-512";
        case "1.2.840.113549.1.1.14":
          return "SHA-224";
        case "1.2.840.113549.1.1.15":
          return "SHA512-224";
        case "1.2.840.113549.1.1.16":
          return "SHA512-256";
        // ECDSA
        case "1.2.840.10045.4.1":
          return "SHA-1";
        case "1.2.840.10045.4.3.1":
          return "SHA-224";
        case "1.2.840.10045.4.3.2":
          return "SHA-256";
        case "1.2.840.10045.4.3.3":
          return "SHA-384";
        case "1.2.840.10045.4.3.4":
          return "SHA-512";
        // RSASSA-PSS: hash is indicated separately
        case "1.2.840.113549.1.1.10": {
          index = indexAfterOID;
          index = expectASN1Seq(data, index).index;
          if (data[index++] !== 160) throw x509Error("non-tag data", data);
          index = readASN1Length(data, index).index;
          index = expectASN1Seq(data, index).index;
          const { oid: hashOID } = readASN1OID(data, index);
          switch (hashOID) {
            // standalone hash OIDs
            case "1.2.840.113549.2.5":
              return "MD5";
            case "1.3.14.3.2.26":
              return "SHA-1";
            case "2.16.840.1.101.3.4.2.1":
              return "SHA-256";
            case "2.16.840.1.101.3.4.2.2":
              return "SHA-384";
            case "2.16.840.1.101.3.4.2.3":
              return "SHA-512";
          }
          throw x509Error("unknown hash OID " + hashOID, data);
        }
        // Ed25519 -- see https://github.com/openssl/openssl/issues/15477
        case "1.3.101.110":
        case "1.3.101.112":
          return "SHA-512";
        // Ed448 -- still not in pg 17.2 (if supported, digest would be SHAKE256 x 64 bytes)
        case "1.3.101.111":
        case "1.3.101.113":
          throw x509Error("Ed448 certificate channel binding is not currently supported by Postgres");
      }
      throw x509Error("unknown OID " + oid, data);
    }
    __name(signatureAlgorithmHashFromCertificate, "signatureAlgorithmHashFromCertificate");
    module.exports = { signatureAlgorithmHashFromCertificate };
  }
});

// node_modules/pg/lib/crypto/sasl.js
var require_sasl = __commonJS({
  "node_modules/pg/lib/crypto/sasl.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var crypto2 = require_utils2();
    var { signatureAlgorithmHashFromCertificate } = require_cert_signatures();
    function saslprep(password) {
      const nonAsciiSpace = /[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/g;
      const mappedToNothing = /[\u00AD\u034F\u1806\u180B\u180C\u180D\u200C\u200D\u2060\uFE00-\uFE0F\uFEFF]/g;
      return password.replace(nonAsciiSpace, " ").replace(mappedToNothing, "").normalize("NFKC");
    }
    __name(saslprep, "saslprep");
    var DEFAULT_MAX_SCRAM_ITERATIONS = 1e5;
    function startSession(mechanisms, stream, scramMaxIterations = DEFAULT_MAX_SCRAM_ITERATIONS) {
      const candidates = ["SCRAM-SHA-256"];
      if (stream) candidates.unshift("SCRAM-SHA-256-PLUS");
      const mechanism = candidates.find((candidate) => mechanisms.includes(candidate));
      if (!mechanism) {
        throw new Error("SASL: Only mechanism(s) " + candidates.join(" and ") + " are supported");
      }
      if (mechanism === "SCRAM-SHA-256-PLUS" && typeof stream.getPeerCertificate !== "function") {
        throw new Error("SASL: Mechanism SCRAM-SHA-256-PLUS requires a certificate");
      }
      const clientNonce = crypto2.randomBytes(18).toString("base64");
      const gs2Header = mechanism === "SCRAM-SHA-256-PLUS" ? "p=tls-server-end-point" : stream ? "y" : "n";
      return {
        mechanism,
        clientNonce,
        response: gs2Header + ",,n=*,r=" + clientNonce,
        message: "SASLInitialResponse",
        scramMaxIterations
      };
    }
    __name(startSession, "startSession");
    async function continueSession(session, password, serverData, stream) {
      if (session.message !== "SASLInitialResponse") {
        throw new Error("SASL: Last message was not SASLInitialResponse");
      }
      if (typeof password !== "string") {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");
      }
      if (password === "") {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a non-empty string");
      }
      if (typeof serverData !== "string") {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
      }
      const sv = parseServerFirstMessage(serverData);
      if (!sv.nonce.startsWith(session.clientNonce)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
      } else if (sv.nonce.length === session.clientNonce.length) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
      }
      const scramMaxIterations = typeof session.scramMaxIterations === "number" ? session.scramMaxIterations : DEFAULT_MAX_SCRAM_ITERATIONS;
      if (scramMaxIterations !== 0 && sv.iteration > scramMaxIterations) {
        throw new Error(
          "SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration count " + sv.iteration + " exceeds scramMaxIterations of " + scramMaxIterations
        );
      }
      const clientFirstMessageBare = "n=*,r=" + session.clientNonce;
      const serverFirstMessage = "r=" + sv.nonce + ",s=" + sv.salt + ",i=" + sv.iteration;
      let channelBinding = stream ? "eSws" : "biws";
      if (session.mechanism === "SCRAM-SHA-256-PLUS") {
        const peerCert = stream.getPeerCertificate().raw;
        let hashName = signatureAlgorithmHashFromCertificate(peerCert);
        if (hashName === "MD5" || hashName === "SHA-1") hashName = "SHA-256";
        const certHash = await crypto2.hashByName(hashName, peerCert);
        const bindingData = Buffer.concat([Buffer.from("p=tls-server-end-point,,"), Buffer.from(certHash)]);
        channelBinding = bindingData.toString("base64");
      }
      const clientFinalMessageWithoutProof = "c=" + channelBinding + ",r=" + sv.nonce;
      const authMessage = clientFirstMessageBare + "," + serverFirstMessage + "," + clientFinalMessageWithoutProof;
      const saltBytes = Buffer.from(sv.salt, "base64");
      const saltedPassword = await crypto2.deriveKey(saslprep(password), saltBytes, sv.iteration);
      const clientKey = await crypto2.hmacSha256(saltedPassword, "Client Key");
      const storedKey = await crypto2.sha256(clientKey);
      const clientSignature = await crypto2.hmacSha256(storedKey, authMessage);
      const clientProof = xorBuffers(Buffer.from(clientKey), Buffer.from(clientSignature)).toString("base64");
      const serverKey = await crypto2.hmacSha256(saltedPassword, "Server Key");
      const serverSignatureBytes = await crypto2.hmacSha256(serverKey, authMessage);
      session.message = "SASLResponse";
      session.serverSignature = Buffer.from(serverSignatureBytes).toString("base64");
      session.response = clientFinalMessageWithoutProof + ",p=" + clientProof;
    }
    __name(continueSession, "continueSession");
    function finalizeSession(session, serverData) {
      if (session.message !== "SASLResponse") {
        throw new Error("SASL: Last message was not SASLResponse");
      }
      if (typeof serverData !== "string") {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
      }
      const { serverSignature } = parseServerFinalMessage(serverData);
      if (serverSignature !== session.serverSignature) {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
      }
    }
    __name(finalizeSession, "finalizeSession");
    function isPrintableChars(text) {
      if (typeof text !== "string") {
        throw new TypeError("SASL: text must be a string");
      }
      return text.split("").map((_, i) => text.charCodeAt(i)).every((c) => c >= 33 && c <= 43 || c >= 45 && c <= 126);
    }
    __name(isPrintableChars, "isPrintableChars");
    function isBase64(text) {
      return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(text);
    }
    __name(isBase64, "isBase64");
    function parseAttributePairs(text) {
      if (typeof text !== "string") {
        throw new TypeError("SASL: attribute pairs text must be a string");
      }
      return new Map(
        text.split(",").map((attrValue) => {
          if (!/^.=/.test(attrValue)) {
            throw new Error("SASL: Invalid attribute pair entry");
          }
          const name = attrValue[0];
          const value = attrValue.substring(2);
          return [name, value];
        })
      );
    }
    __name(parseAttributePairs, "parseAttributePairs");
    function parseServerFirstMessage(data) {
      const attrPairs = parseAttributePairs(data);
      const nonce = attrPairs.get("r");
      if (!nonce) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
      } else if (!isPrintableChars(nonce)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
      }
      const salt = attrPairs.get("s");
      if (!salt) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
      } else if (!isBase64(salt)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64");
      }
      const iterationText = attrPairs.get("i");
      if (!iterationText) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
      } else if (!/^[1-9][0-9]*$/.test(iterationText)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
      }
      const iteration = parseInt(iterationText, 10);
      return {
        nonce,
        salt,
        iteration
      };
    }
    __name(parseServerFirstMessage, "parseServerFirstMessage");
    function parseServerFinalMessage(serverData) {
      const attrPairs = parseAttributePairs(serverData);
      const error = attrPairs.get("e");
      const serverSignature = attrPairs.get("v");
      if (error) {
        throw new Error(`SASL: SCRAM-SERVER-FINAL-MESSAGE: server returned error: "${error}"`);
      }
      if (!serverSignature) {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");
      } else if (!isBase64(serverSignature)) {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
      }
      return {
        serverSignature
      };
    }
    __name(parseServerFinalMessage, "parseServerFinalMessage");
    function xorBuffers(a, b) {
      if (!Buffer.isBuffer(a)) {
        throw new TypeError("first argument must be a Buffer");
      }
      if (!Buffer.isBuffer(b)) {
        throw new TypeError("second argument must be a Buffer");
      }
      if (a.length !== b.length) {
        throw new Error("Buffer lengths must match");
      }
      if (a.length === 0) {
        throw new Error("Buffers cannot be empty");
      }
      return Buffer.from(a.map((_, i) => a[i] ^ b[i]));
    }
    __name(xorBuffers, "xorBuffers");
    module.exports = {
      startSession,
      continueSession,
      finalizeSession,
      DEFAULT_MAX_SCRAM_ITERATIONS
    };
  }
});

// node_modules/pg/lib/type-overrides.js
var require_type_overrides = __commonJS({
  "node_modules/pg/lib/type-overrides.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var types = require_pg_types();
    function TypeOverrides(userTypes) {
      this._types = userTypes || types;
      this.text = {};
      this.binary = {};
    }
    __name(TypeOverrides, "TypeOverrides");
    TypeOverrides.prototype.getOverrides = function(format) {
      switch (format) {
        case "text":
          return this.text;
        case "binary":
          return this.binary;
        default:
          return {};
      }
    };
    TypeOverrides.prototype.setTypeParser = function(oid, format, parseFn) {
      if (typeof format === "function") {
        parseFn = format;
        format = "text";
      }
      this.getOverrides(format)[oid] = parseFn;
    };
    TypeOverrides.prototype.getTypeParser = function(oid, format) {
      format = format || "text";
      return this.getOverrides(format)[oid] || this._types.getTypeParser(oid, format);
    };
    module.exports = TypeOverrides;
  }
});

// node-built-in-modules:dns
import libDefault5 from "dns";
var require_dns = __commonJS({
  "node-built-in-modules:dns"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault5;
  }
});

// node-built-in-modules:fs
import libDefault6 from "fs";
var require_fs = __commonJS({
  "node-built-in-modules:fs"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault6;
  }
});

// node_modules/pg-connection-string/index.js
var require_pg_connection_string = __commonJS({
  "node_modules/pg-connection-string/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    function parse(str, options = {}) {
      if (str.charAt(0) === "/") {
        const config2 = str.split(" ");
        return { host: config2[0], database: config2[1] };
      }
      const config = /* @__PURE__ */ Object.create(null);
      let result;
      let dummyHost = false;
      if (/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(str)) {
        str = encodeURI(str).replace(/%25(\d\d)/g, "%$1");
      }
      try {
        try {
          result = new URL(str, "postgres://base");
        } catch (e) {
          result = new URL(str.replace("@/", "@___DUMMY___/"), "postgres://base");
          dummyHost = true;
        }
      } catch (err) {
        err.input && (err.input = "*****REDACTED*****");
        throw err;
      }
      for (const entry of result.searchParams.entries()) {
        config[entry[0]] = entry[1];
      }
      config.user = config.user || decodeURIComponent(result.username);
      config.password = config.password || decodeURIComponent(result.password);
      if (result.protocol == "socket:") {
        config.host = decodeURI(result.pathname);
        config.database = result.searchParams.get("db");
        config.client_encoding = result.searchParams.get("encoding");
        return config;
      }
      const hostname = (dummyHost ? "" : result.hostname).replace(/^\[(.+)\]$/, "$1");
      if (!config.host) {
        config.host = decodeURIComponent(hostname);
      } else if (hostname && /^%2f/i.test(hostname)) {
        result.pathname = hostname + result.pathname;
      }
      if (!config.port) {
        config.port = result.port;
      }
      const pathname = result.pathname.slice(1) || null;
      config.database = pathname ? decodeURI(pathname) : null;
      if (config.ssl === "true" || config.ssl === "1") {
        config.ssl = true;
      }
      if (config.ssl === "0") {
        config.ssl = false;
      }
      if (config.sslcert || config.sslkey || config.sslrootcert || config.sslmode) {
        config.ssl = {};
      }
      if (config.sslnegotiation === "direct" && config.ssl === void 0) {
        config.ssl = true;
      }
      const fs = config.sslcert || config.sslkey || config.sslrootcert ? require_fs() : null;
      if (config.sslcert) {
        config.ssl.cert = fs.readFileSync(config.sslcert).toString();
      }
      if (config.sslkey) {
        config.ssl.key = fs.readFileSync(config.sslkey).toString();
      }
      if (config.sslrootcert) {
        config.ssl.ca = fs.readFileSync(config.sslrootcert).toString();
      }
      if (options.useLibpqCompat && config.uselibpqcompat) {
        throw new Error("Both useLibpqCompat and uselibpqcompat are set. Please use only one of them.");
      }
      if (config.uselibpqcompat === "true" || options.useLibpqCompat) {
        switch (config.sslmode) {
          case "disable": {
            config.ssl = false;
            break;
          }
          case "prefer": {
            config.ssl.rejectUnauthorized = false;
            break;
          }
          case "require": {
            if (config.sslrootcert) {
              config.ssl.checkServerIdentity = function() {
              };
            } else {
              config.ssl.rejectUnauthorized = false;
            }
            break;
          }
          case "verify-ca": {
            if (!config.ssl.ca) {
              throw new Error(
                "SECURITY WARNING: Using sslmode=verify-ca requires specifying a CA with sslrootcert. If a public CA is used, verify-ca allows connections to a server that somebody else may have registered with the CA, making you vulnerable to Man-in-the-Middle attacks. Either specify a custom CA certificate with sslrootcert parameter or use sslmode=verify-full for proper security."
              );
            }
            config.ssl.checkServerIdentity = function() {
            };
            break;
          }
          case "verify-full": {
            break;
          }
        }
      } else {
        switch (config.sslmode) {
          case "disable": {
            config.ssl = false;
            break;
          }
          case "prefer":
          case "require":
          case "verify-ca":
          case "verify-full": {
            if (config.sslmode !== "verify-full") {
              deprecatedSslModeWarning(config.sslmode);
            }
            break;
          }
          case "no-verify": {
            config.ssl.rejectUnauthorized = false;
            break;
          }
        }
      }
      return config;
    }
    __name(parse, "parse");
    function toConnectionOptions(sslConfig) {
      const connectionOptions = Object.entries(sslConfig).reduce((c, [key, value]) => {
        if (value !== void 0 && value !== null) {
          c[key] = value;
        }
        return c;
      }, /* @__PURE__ */ Object.create(null));
      return connectionOptions;
    }
    __name(toConnectionOptions, "toConnectionOptions");
    function toClientConfig(config) {
      const poolConfig = Object.entries(config).reduce((c, [key, value]) => {
        if (key === "ssl") {
          const sslConfig = value;
          if (typeof sslConfig === "boolean") {
            c[key] = sslConfig;
          }
          if (typeof sslConfig === "object") {
            c[key] = toConnectionOptions(sslConfig);
          }
        } else if (value !== void 0 && value !== null) {
          if (key === "port") {
            if (value !== "") {
              const v = parseInt(value, 10);
              if (isNaN(v)) {
                throw new Error(`Invalid ${key}: ${value}`);
              }
              c[key] = v;
            }
          } else {
            c[key] = value;
          }
        }
        return c;
      }, /* @__PURE__ */ Object.create(null));
      return poolConfig;
    }
    __name(toClientConfig, "toClientConfig");
    function parseIntoClientConfig(str) {
      return toClientConfig(parse(str));
    }
    __name(parseIntoClientConfig, "parseIntoClientConfig");
    function deprecatedSslModeWarning(sslmode) {
      if (!deprecatedSslModeWarning.warned && typeof process !== "undefined" && process.emitWarning) {
        deprecatedSslModeWarning.warned = true;
        process.emitWarning(`SECURITY WARNING: The SSL modes 'prefer', 'require', and 'verify-ca' are treated as aliases for 'verify-full'.
In the next major version (pg-connection-string v3.0.0 and pg v9.0.0), these modes will adopt standard libpq semantics, which have weaker security guarantees.

To prepare for this change:
- If you want the current behavior, explicitly use 'sslmode=verify-full'
- If you want libpq compatibility now, use 'uselibpqcompat=true&sslmode=${sslmode}'

See https://www.postgresql.org/docs/current/libpq-ssl.html for libpq SSL mode definitions.`);
      }
    }
    __name(deprecatedSslModeWarning, "deprecatedSslModeWarning");
    module.exports = parse;
    parse.parse = parse;
    parse.toClientConfig = toClientConfig;
    parse.parseIntoClientConfig = parseIntoClientConfig;
  }
});

// node_modules/pg/lib/connection-parameters.js
var require_connection_parameters = __commonJS({
  "node_modules/pg/lib/connection-parameters.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var dns = require_dns();
    var defaults = require_defaults();
    var parse = require_pg_connection_string().parse;
    var val = /* @__PURE__ */ __name(function(key, config, envVar) {
      if (config[key]) {
        return config[key];
      }
      if (envVar === void 0) {
        envVar = process.env["PG" + key.toUpperCase()];
      } else if (envVar === false) {
      } else {
        envVar = process.env[envVar];
      }
      return envVar || defaults[key];
    }, "val");
    var readSSLConfigFromEnvironment = /* @__PURE__ */ __name(function() {
      switch (process.env.PGSSLMODE) {
        case "disable":
          return false;
        case "prefer":
        case "require":
        case "verify-ca":
        case "verify-full":
          return true;
        case "no-verify":
          return { rejectUnauthorized: false };
      }
      return defaults.ssl;
    }, "readSSLConfigFromEnvironment");
    var quoteParamValue = /* @__PURE__ */ __name(function(value) {
      return "'" + ("" + value).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
    }, "quoteParamValue");
    var add = /* @__PURE__ */ __name(function(params, config, paramName) {
      const value = config[paramName];
      if (value !== void 0 && value !== null) {
        params.push(paramName + "=" + quoteParamValue(value));
      }
    }, "add");
    var ConnectionParameters = class {
      static {
        __name(this, "ConnectionParameters");
      }
      constructor(config) {
        config = typeof config === "string" ? parse(config) : config || {};
        if (config.connectionString) {
          config = Object.assign({}, config, parse(config.connectionString));
        }
        this.user = val("user", config);
        this.database = val("database", config);
        if (this.database === void 0) {
          this.database = this.user;
        }
        this.port = parseInt(val("port", config), 10);
        this.host = val("host", config);
        Object.defineProperty(this, "password", {
          configurable: true,
          enumerable: false,
          writable: true,
          value: val("password", config)
        });
        this.binary = val("binary", config);
        this.options = val("options", config);
        this.ssl = typeof config.ssl === "undefined" ? readSSLConfigFromEnvironment() : config.ssl;
        if (typeof this.ssl === "string") {
          if (this.ssl === "true") {
            this.ssl = true;
          }
        }
        if (this.ssl === "no-verify") {
          this.ssl = { rejectUnauthorized: false };
        }
        if (this.ssl && this.ssl.key) {
          Object.defineProperty(this.ssl, "key", {
            enumerable: false
          });
        }
        this.sslnegotiation = val("sslnegotiation", config, "PGSSLNEGOTIATION");
        if (this.sslnegotiation !== void 0 && this.sslnegotiation !== "postgres" && this.sslnegotiation !== "direct") {
          throw new Error(
            `Invalid sslnegotiation value: "${this.sslnegotiation}". Valid values are "postgres" and "direct".`
          );
        }
        if (this.sslnegotiation === "direct" && !this.ssl) {
          throw new Error("sslnegotiation=direct requires SSL to be enabled");
        }
        this.client_encoding = val("client_encoding", config);
        this.replication = val("replication", config);
        this.isDomainSocket = !(this.host || "").indexOf("/");
        this.application_name = val("application_name", config, "PGAPPNAME");
        this.fallback_application_name = val("fallback_application_name", config, false);
        this.statement_timeout = val("statement_timeout", config, false);
        this.lock_timeout = val("lock_timeout", config, false);
        this.idle_in_transaction_session_timeout = val("idle_in_transaction_session_timeout", config, false);
        this.query_timeout = val("query_timeout", config, false);
        if (config.connectionTimeoutMillis === void 0) {
          this.connect_timeout = process.env.PGCONNECT_TIMEOUT || 0;
        } else {
          this.connect_timeout = Math.floor(config.connectionTimeoutMillis / 1e3);
        }
        if (config.keepAlive === false) {
          this.keepalives = 0;
        } else if (config.keepAlive === true) {
          this.keepalives = 1;
        }
        if (typeof config.keepAliveInitialDelayMillis === "number") {
          this.keepalives_idle = Math.floor(config.keepAliveInitialDelayMillis / 1e3);
        }
      }
      getLibpqConnectionString(cb) {
        const params = [];
        add(params, this, "user");
        add(params, this, "password");
        add(params, this, "port");
        add(params, this, "application_name");
        add(params, this, "fallback_application_name");
        add(params, this, "connect_timeout");
        add(params, this, "options");
        const ssl = typeof this.ssl === "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
        add(params, ssl, "sslmode");
        add(params, ssl, "sslca");
        add(params, ssl, "sslkey");
        add(params, ssl, "sslcert");
        add(params, ssl, "sslrootcert");
        add(params, this, "sslnegotiation");
        if (this.database) {
          params.push("dbname=" + quoteParamValue(this.database));
        }
        if (this.replication) {
          params.push("replication=" + quoteParamValue(this.replication));
        }
        if (this.host) {
          params.push("host=" + quoteParamValue(this.host));
        }
        if (this.isDomainSocket) {
          return cb(null, params.join(" "));
        }
        if (this.client_encoding) {
          params.push("client_encoding=" + quoteParamValue(this.client_encoding));
        }
        dns.lookup(this.host, function(err, address) {
          if (err) return cb(err, null);
          params.push("hostaddr=" + quoteParamValue(address));
          return cb(null, params.join(" "));
        });
      }
    };
    module.exports = ConnectionParameters;
  }
});

// node_modules/pg/lib/result.js
var require_result = __commonJS({
  "node_modules/pg/lib/result.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var types = require_pg_types();
    var matchRegexp = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/;
    var Result = class {
      static {
        __name(this, "Result");
      }
      constructor(rowMode, types2) {
        this.command = null;
        this.rowCount = null;
        this.oid = null;
        this.rows = [];
        this.fields = [];
        this._parsers = void 0;
        this._types = types2;
        this.RowCtor = null;
        this.rowAsArray = rowMode === "array";
        if (this.rowAsArray) {
          this.parseRow = this._parseRowAsArray;
        }
        this._prebuiltEmptyResultObject = null;
      }
      // adds a command complete message
      addCommandComplete(msg) {
        let match;
        if (msg.text) {
          match = matchRegexp.exec(msg.text);
        } else {
          match = matchRegexp.exec(msg.command);
        }
        if (match) {
          this.command = match[1];
          if (match[3]) {
            this.oid = parseInt(match[2], 10);
            this.rowCount = parseInt(match[3], 10);
          } else if (match[2]) {
            this.rowCount = parseInt(match[2], 10);
          }
        }
      }
      _parseRowAsArray(rowData) {
        const row = new Array(rowData.length);
        for (let i = 0, len = rowData.length; i < len; i++) {
          const rawValue = rowData[i];
          if (rawValue !== null) {
            row[i] = this._parsers[i](rawValue);
          } else {
            row[i] = null;
          }
        }
        return row;
      }
      parseRow(rowData) {
        const row = { ...this._prebuiltEmptyResultObject };
        for (let i = 0, len = rowData.length; i < len; i++) {
          const rawValue = rowData[i];
          const field = this.fields[i].name;
          if (rawValue !== null) {
            const v = this.fields[i].format === "binary" ? Buffer.from(rawValue) : rawValue;
            row[field] = this._parsers[i](v);
          } else {
            row[field] = null;
          }
        }
        return row;
      }
      addRow(row) {
        this.rows.push(row);
      }
      addFields(fieldDescriptions) {
        this.fields = fieldDescriptions;
        if (this.fields.length) {
          this._parsers = new Array(fieldDescriptions.length);
        }
        const row = /* @__PURE__ */ Object.create(null);
        for (let i = 0; i < fieldDescriptions.length; i++) {
          const desc = fieldDescriptions[i];
          row[desc.name] = null;
          if (this._types) {
            this._parsers[i] = this._types.getTypeParser(desc.dataTypeID, desc.format || "text");
          } else {
            this._parsers[i] = types.getTypeParser(desc.dataTypeID, desc.format || "text");
          }
        }
        this._prebuiltEmptyResultObject = { ...row };
      }
    };
    module.exports = Result;
  }
});

// node_modules/pg/lib/query.js
var require_query = __commonJS({
  "node_modules/pg/lib/query.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var { EventEmitter } = require_events();
    var Result = require_result();
    var utils = require_utils();
    var Query = class extends EventEmitter {
      static {
        __name(this, "Query");
      }
      constructor(config, values, callback) {
        super();
        config = utils.normalizeQueryConfig(config, values, callback);
        this.text = config.text;
        this.values = config.values;
        this.rows = config.rows;
        this.types = config.types;
        this.name = config.name;
        this.queryMode = config.queryMode;
        this.binary = config.binary;
        this.portal = config.portal || "";
        this.callback = config.callback;
        this._rowMode = config.rowMode;
        if (process.domain && config.callback) {
          this.callback = process.domain.bind(config.callback);
        }
        this._result = new Result(this._rowMode, this.types);
        this._results = this._result;
        this._canceledDueToError = false;
      }
      requiresPreparation() {
        if (this.queryMode === "extended") {
          return true;
        }
        if (this.name) {
          return true;
        }
        if (this.rows) {
          return true;
        }
        if (!this.text) {
          return false;
        }
        if (!this.values) {
          return false;
        }
        return this.values.length > 0;
      }
      _checkForMultirow() {
        if (this._result.command) {
          if (!Array.isArray(this._results)) {
            this._results = [this._result];
          }
          this._result = new Result(this._rowMode, this._result._types);
          this._results.push(this._result);
        }
      }
      // associates row metadata from the supplied
      // message with this query object
      // metadata used when parsing row results
      handleRowDescription(msg) {
        this._checkForMultirow();
        this._result.addFields(msg.fields);
        this._accumulateRows = this.callback || !this.listeners("row").length;
      }
      handleDataRow(msg) {
        let row;
        if (this._canceledDueToError) {
          return;
        }
        try {
          row = this._result.parseRow(msg.fields);
        } catch (err) {
          this._canceledDueToError = err;
          return;
        }
        this.emit("row", row, this._result);
        if (this._accumulateRows) {
          this._result.addRow(row);
        }
      }
      handleCommandComplete(msg, connection) {
        this._checkForMultirow();
        this._result.addCommandComplete(msg);
        if (this.rows) {
          connection.sync();
        }
      }
      // if a named prepared statement is created with empty query text
      // the backend will send an emptyQuery message but *not* a command complete message
      // since we pipeline sync immediately after execute we don't need to do anything here
      // unless we have rows specified, in which case we did not pipeline the initial sync call
      handleEmptyQuery(connection) {
        if (this.rows) {
          connection.sync();
        }
      }
      handleError(err, connection) {
        if (this._canceledDueToError) {
          err = this._canceledDueToError;
          this._canceledDueToError = false;
        }
        if (this.callback) {
          return this.callback(err);
        }
        this.emit("error", err);
      }
      handleReadyForQuery(con) {
        if (this._canceledDueToError) {
          return this.handleError(this._canceledDueToError, con);
        }
        if (this.callback) {
          try {
            this.callback(null, this._results);
          } catch (err) {
            process.nextTick(() => {
              throw err;
            });
          }
        }
        this.emit("end", this._results);
      }
      submit(connection) {
        if (typeof this.text !== "string" && typeof this.name !== "string") {
          return new Error("A query must have either text or a name. Supplying neither is unsupported.");
        }
        const previous = connection.parsedStatements[this.name] || connection.submittedNamedStatements[this.name];
        if (this.text && previous && this.text !== previous) {
          return new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
        }
        if (this.values && !Array.isArray(this.values)) {
          return new Error("Query values must be an array");
        }
        if (this.requiresPreparation()) {
          connection.stream.cork && connection.stream.cork();
          try {
            this.prepare(connection);
          } finally {
            connection.stream.uncork && connection.stream.uncork();
          }
        } else {
          connection.query(this.text);
        }
        return null;
      }
      hasBeenParsed(connection) {
        return this.name && (connection.parsedStatements[this.name] !== void 0 || connection.submittedNamedStatements[this.name] !== void 0);
      }
      handlePortalSuspended(connection) {
        this._getRows(connection, this.rows);
      }
      _getRows(connection, rows) {
        connection.execute({
          portal: this.portal,
          rows
        });
        if (!rows) {
          connection.sync();
        } else {
          connection.flush();
        }
      }
      // http://developer.postgresql.org/pgdocs/postgres/protocol-flow.html#PROTOCOL-FLOW-EXT-QUERY
      prepare(connection) {
        if (!this.hasBeenParsed(connection)) {
          connection.parse({
            text: this.text,
            name: this.name,
            types: this.types
          });
          if (this.name) {
            connection.submittedNamedStatements[this.name] = this.text;
          }
        }
        try {
          connection.bind({
            portal: this.portal,
            statement: this.name,
            values: this.values,
            binary: this.binary,
            valueMapper: utils.prepareValue
          });
        } catch (err) {
          connection.close({ type: "S", name: this.name });
          connection.sync();
          this.handleError(err, connection);
          return;
        }
        connection.describe({
          type: "P",
          name: this.portal || ""
        });
        this._getRows(connection, this.rows);
      }
      handleCopyInResponse(connection) {
        connection.sendCopyFail("No source stream defined");
      }
      handleCopyData(msg, connection) {
      }
    };
    module.exports = Query;
  }
});

// node_modules/pg-protocol/dist/messages.js
var require_messages = __commonJS({
  "node_modules/pg-protocol/dist/messages.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NoticeMessage = exports.DataRowMessage = exports.CommandCompleteMessage = exports.ReadyForQueryMessage = exports.NotificationResponseMessage = exports.BackendKeyDataMessage = exports.AuthenticationMD5Password = exports.ParameterStatusMessage = exports.ParameterDescriptionMessage = exports.RowDescriptionMessage = exports.Field = exports.CopyResponse = exports.CopyDataMessage = exports.DatabaseError = exports.copyDone = exports.emptyQuery = exports.replicationStart = exports.portalSuspended = exports.noData = exports.closeComplete = exports.bindComplete = exports.parseComplete = void 0;
    exports.parseComplete = {
      name: "parseComplete",
      length: 5
    };
    exports.bindComplete = {
      name: "bindComplete",
      length: 5
    };
    exports.closeComplete = {
      name: "closeComplete",
      length: 5
    };
    exports.noData = {
      name: "noData",
      length: 5
    };
    exports.portalSuspended = {
      name: "portalSuspended",
      length: 5
    };
    exports.replicationStart = {
      name: "replicationStart",
      length: 4
    };
    exports.emptyQuery = {
      name: "emptyQuery",
      length: 4
    };
    exports.copyDone = {
      name: "copyDone",
      length: 4
    };
    var DatabaseError = class extends Error {
      static {
        __name(this, "DatabaseError");
      }
      constructor(message, length, name) {
        super(message);
        this.length = length;
        this.name = name;
      }
    };
    exports.DatabaseError = DatabaseError;
    var CopyDataMessage = class {
      static {
        __name(this, "CopyDataMessage");
      }
      constructor(length, chunk) {
        this.length = length;
        this.chunk = chunk;
        this.name = "copyData";
      }
    };
    exports.CopyDataMessage = CopyDataMessage;
    var CopyResponse = class {
      static {
        __name(this, "CopyResponse");
      }
      constructor(length, name, binary, columnCount) {
        this.length = length;
        this.name = name;
        this.binary = binary;
        this.columnTypes = new Array(columnCount);
      }
    };
    exports.CopyResponse = CopyResponse;
    var Field = class {
      static {
        __name(this, "Field");
      }
      constructor(name, tableID, columnID, dataTypeID, dataTypeSize, dataTypeModifier, format) {
        this.name = name;
        this.tableID = tableID;
        this.columnID = columnID;
        this.dataTypeID = dataTypeID;
        this.dataTypeSize = dataTypeSize;
        this.dataTypeModifier = dataTypeModifier;
        this.format = format;
      }
    };
    exports.Field = Field;
    var RowDescriptionMessage = class {
      static {
        __name(this, "RowDescriptionMessage");
      }
      constructor(length, fieldCount) {
        this.length = length;
        this.fieldCount = fieldCount;
        this.name = "rowDescription";
        this.fields = new Array(this.fieldCount);
      }
    };
    exports.RowDescriptionMessage = RowDescriptionMessage;
    var ParameterDescriptionMessage = class {
      static {
        __name(this, "ParameterDescriptionMessage");
      }
      constructor(length, parameterCount) {
        this.length = length;
        this.parameterCount = parameterCount;
        this.name = "parameterDescription";
        this.dataTypeIDs = new Array(this.parameterCount);
      }
    };
    exports.ParameterDescriptionMessage = ParameterDescriptionMessage;
    var ParameterStatusMessage = class {
      static {
        __name(this, "ParameterStatusMessage");
      }
      constructor(length, parameterName, parameterValue) {
        this.length = length;
        this.parameterName = parameterName;
        this.parameterValue = parameterValue;
        this.name = "parameterStatus";
      }
    };
    exports.ParameterStatusMessage = ParameterStatusMessage;
    var AuthenticationMD5Password = class {
      static {
        __name(this, "AuthenticationMD5Password");
      }
      constructor(length, salt) {
        this.length = length;
        this.salt = salt;
        this.name = "authenticationMD5Password";
      }
    };
    exports.AuthenticationMD5Password = AuthenticationMD5Password;
    var BackendKeyDataMessage = class {
      static {
        __name(this, "BackendKeyDataMessage");
      }
      constructor(length, processID, secretKey) {
        this.length = length;
        this.processID = processID;
        this.secretKey = secretKey;
        this.name = "backendKeyData";
      }
    };
    exports.BackendKeyDataMessage = BackendKeyDataMessage;
    var NotificationResponseMessage = class {
      static {
        __name(this, "NotificationResponseMessage");
      }
      constructor(length, processId, channel, payload) {
        this.length = length;
        this.processId = processId;
        this.channel = channel;
        this.payload = payload;
        this.name = "notification";
      }
    };
    exports.NotificationResponseMessage = NotificationResponseMessage;
    var ReadyForQueryMessage = class {
      static {
        __name(this, "ReadyForQueryMessage");
      }
      constructor(length, status) {
        this.length = length;
        this.status = status;
        this.name = "readyForQuery";
      }
    };
    exports.ReadyForQueryMessage = ReadyForQueryMessage;
    var CommandCompleteMessage = class {
      static {
        __name(this, "CommandCompleteMessage");
      }
      constructor(length, text) {
        this.length = length;
        this.text = text;
        this.name = "commandComplete";
      }
    };
    exports.CommandCompleteMessage = CommandCompleteMessage;
    var DataRowMessage = class {
      static {
        __name(this, "DataRowMessage");
      }
      constructor(length, fields) {
        this.length = length;
        this.fields = fields;
        this.name = "dataRow";
        this.fieldCount = fields.length;
      }
    };
    exports.DataRowMessage = DataRowMessage;
    var NoticeMessage = class {
      static {
        __name(this, "NoticeMessage");
      }
      constructor(length, message) {
        this.length = length;
        this.message = message;
        this.name = "notice";
      }
    };
    exports.NoticeMessage = NoticeMessage;
  }
});

// node_modules/pg-protocol/dist/buffer-writer.js
var require_buffer_writer = __commonJS({
  "node_modules/pg-protocol/dist/buffer-writer.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Writer = void 0;
    var Writer = class {
      static {
        __name(this, "Writer");
      }
      constructor(size = 256) {
        this.size = size;
        this.offset = 5;
        this.headerPosition = 0;
        this.buffer = Buffer.allocUnsafe(size);
      }
      ensure(size) {
        const remaining = this.buffer.length - this.offset;
        if (remaining < size) {
          const oldBuffer = this.buffer;
          const newSize = oldBuffer.length + (oldBuffer.length >> 1) + size;
          this.buffer = Buffer.allocUnsafe(newSize);
          oldBuffer.copy(this.buffer, 0, 0, this.offset);
        }
      }
      addInt32(num) {
        this.ensure(4);
        this.buffer[this.offset++] = num >>> 24 & 255;
        this.buffer[this.offset++] = num >>> 16 & 255;
        this.buffer[this.offset++] = num >>> 8 & 255;
        this.buffer[this.offset++] = num >>> 0 & 255;
        return this;
      }
      addInt16(num) {
        this.ensure(2);
        this.buffer[this.offset++] = num >>> 8 & 255;
        this.buffer[this.offset++] = num >>> 0 & 255;
        return this;
      }
      addCString(string) {
        if (!string) {
          this.ensure(1);
        } else {
          const len = Buffer.byteLength(string);
          this.ensure(len + 1);
          this.buffer.write(string, this.offset, "utf-8");
          this.offset += len;
        }
        this.buffer[this.offset++] = 0;
        return this;
      }
      addString(string = "") {
        const len = Buffer.byteLength(string);
        this.ensure(len);
        this.buffer.write(string, this.offset);
        this.offset += len;
        return this;
      }
      // Write an Int32 byte-length prefix immediately followed by the string's UTF-8
      // bytes. Postgres' Bind wire format prefixes every parameter with its length,
      // and doing it in one method computes Buffer.byteLength ONCE — the previous
      // `addInt32(Buffer.byteLength(s)).addString(s)` pairing scanned the string
      // three times (byteLength for the prefix, byteLength again inside addString,
      // then the encode), which is costly for large text parameters.
      addInt32PrefixedString(string) {
        const len = Buffer.byteLength(string);
        this.ensure(4 + len);
        const buffer = this.buffer;
        let offset = this.offset;
        buffer[offset++] = len >>> 24 & 255;
        buffer[offset++] = len >>> 16 & 255;
        buffer[offset++] = len >>> 8 & 255;
        buffer[offset++] = len >>> 0 & 255;
        buffer.write(string, offset, "utf-8");
        this.offset = offset + len;
        return this;
      }
      add(otherBuffer) {
        this.ensure(otherBuffer.length);
        otherBuffer.copy(this.buffer, this.offset);
        this.offset += otherBuffer.length;
        return this;
      }
      /**
       * Appends an uninitialized block of {@link size} bytes to the buffer and returns its offset.
       */
      reserveUnsafe(size) {
        const offset = this.offset;
        this.ensure(size);
        this.offset += size;
        return offset;
      }
      join(code) {
        if (code) {
          this.buffer[this.headerPosition] = code;
          const length = this.offset - (this.headerPosition + 1);
          this.buffer.writeInt32BE(length, this.headerPosition + 1);
        }
        return this.buffer.slice(code ? 0 : 5, this.offset);
      }
      flush(code) {
        const result = this.join(code);
        this.offset = 5;
        this.headerPosition = 0;
        this.buffer = Buffer.allocUnsafe(this.size);
        return result;
      }
      clear() {
        this.offset = 5;
        this.headerPosition = 0;
      }
    };
    exports.Writer = Writer;
  }
});

// node_modules/pg-protocol/dist/serializer.js
var require_serializer = __commonJS({
  "node_modules/pg-protocol/dist/serializer.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.serialize = void 0;
    var buffer_writer_1 = require_buffer_writer();
    var writer = new buffer_writer_1.Writer();
    var startup = /* @__PURE__ */ __name((opts) => {
      writer.addInt16(3).addInt16(0);
      for (const key of Object.keys(opts)) {
        writer.addCString(key).addCString(opts[key]);
      }
      writer.addCString("client_encoding").addCString("UTF8");
      const bodyBuffer = writer.addCString("").flush();
      const length = bodyBuffer.length + 4;
      return new buffer_writer_1.Writer().addInt32(length).add(bodyBuffer).flush();
    }, "startup");
    var requestSsl = /* @__PURE__ */ __name(() => {
      const response = Buffer.allocUnsafe(8);
      response.writeInt32BE(8, 0);
      response.writeInt32BE(80877103, 4);
      return response;
    }, "requestSsl");
    var password = /* @__PURE__ */ __name((password2) => {
      return writer.addCString(password2).flush(
        112
        /* code.startup */
      );
    }, "password");
    var sendSASLInitialResponseMessage = /* @__PURE__ */ __name(function(mechanism, initialResponse) {
      writer.addCString(mechanism).addInt32PrefixedString(initialResponse);
      return writer.flush(
        112
        /* code.startup */
      );
    }, "sendSASLInitialResponseMessage");
    var sendSCRAMClientFinalMessage = /* @__PURE__ */ __name(function(additionalData) {
      return writer.addString(additionalData).flush(
        112
        /* code.startup */
      );
    }, "sendSCRAMClientFinalMessage");
    var query = /* @__PURE__ */ __name((text) => {
      return writer.addCString(text).flush(
        81
        /* code.query */
      );
    }, "query");
    var emptyArray = [];
    var parse = /* @__PURE__ */ __name((query2) => {
      const name = query2.name || "";
      if (name.length > 63) {
        console.error("Warning! Postgres only supports 63 characters for query names.");
        console.error("You supplied %s (%s)", name, name.length);
        console.error("This can cause conflicts and silent errors executing queries");
      }
      const types = query2.types || emptyArray;
      const len = types.length;
      const buffer = writer.addCString(name).addCString(query2.text).addInt16(len);
      for (let i = 0; i < len; i++) {
        buffer.addInt32(types[i]);
      }
      return writer.flush(
        80
        /* code.parse */
      );
    }, "parse");
    var writeValues = /* @__PURE__ */ __name(function(values, valueMapper, formatsOffset) {
      const len = values.length;
      for (let i = 0; i < len; i++) {
        const mappedVal = valueMapper ? valueMapper(values[i], i) : values[i];
        let formatByte = 0;
        if (mappedVal == null) {
          writer.addInt32(-1);
        } else if (mappedVal instanceof Buffer) {
          formatByte = 1;
          writer.addInt32(mappedVal.length);
          writer.add(mappedVal);
        } else {
          writer.addInt32PrefixedString(mappedVal);
        }
        const buf = writer.buffer;
        buf[formatsOffset++] = 0;
        buf[formatsOffset++] = formatByte;
      }
    }, "writeValues");
    var bind = /* @__PURE__ */ __name((config = {}) => {
      const portal = config.portal || "";
      const statement = config.statement || "";
      const binary = config.binary || false;
      const values = config.values || emptyArray;
      const len = values.length;
      writer.addCString(portal).addCString(statement);
      writer.addInt16(len);
      const formatsOffset = writer.reserveUnsafe(len * 2);
      writer.addInt16(len);
      try {
        writeValues(values, config.valueMapper, formatsOffset);
      } catch (err) {
        writer.clear();
        throw err;
      }
      writer.addInt16(1);
      writer.addInt16(
        binary ? 1 : 0
        /* ParamType.STRING */
      );
      return writer.flush(
        66
        /* code.bind */
      );
    }, "bind");
    var emptyExecute = Buffer.from([69, 0, 0, 0, 9, 0, 0, 0, 0, 0]);
    var execute = /* @__PURE__ */ __name((config) => {
      if (!config || !config.portal && !config.rows) {
        return emptyExecute;
      }
      const portal = config.portal || "";
      const rows = config.rows || 0;
      const portalLength = Buffer.byteLength(portal);
      const len = 4 + portalLength + 1 + 4;
      const buff = Buffer.allocUnsafe(1 + len);
      buff[0] = 69;
      buff.writeInt32BE(len, 1);
      buff.write(portal, 5, "utf-8");
      buff[portalLength + 5] = 0;
      buff.writeUInt32BE(rows, buff.length - 4);
      return buff;
    }, "execute");
    var cancel = /* @__PURE__ */ __name((processID, secretKey) => {
      const buffer = Buffer.allocUnsafe(16);
      buffer.writeInt32BE(16, 0);
      buffer.writeInt16BE(1234, 4);
      buffer.writeInt16BE(5678, 6);
      buffer.writeInt32BE(processID, 8);
      buffer.writeInt32BE(secretKey, 12);
      return buffer;
    }, "cancel");
    var cstringMessage = /* @__PURE__ */ __name((code, string) => {
      const stringLen = Buffer.byteLength(string);
      const len = 4 + stringLen + 1;
      const buffer = Buffer.allocUnsafe(1 + len);
      buffer[0] = code;
      buffer.writeInt32BE(len, 1);
      buffer.write(string, 5, "utf-8");
      buffer[len] = 0;
      return buffer;
    }, "cstringMessage");
    var emptyDescribePortal = writer.addCString("P").flush(
      68
      /* code.describe */
    );
    var emptyDescribeStatement = writer.addCString("S").flush(
      68
      /* code.describe */
    );
    var describe = /* @__PURE__ */ __name((msg) => {
      return msg.name ? cstringMessage(68, `${msg.type}${msg.name || ""}`) : msg.type === "P" ? emptyDescribePortal : emptyDescribeStatement;
    }, "describe");
    var close = /* @__PURE__ */ __name((msg) => {
      const text = `${msg.type}${msg.name || ""}`;
      return cstringMessage(67, text);
    }, "close");
    var copyData = /* @__PURE__ */ __name((chunk) => {
      return writer.add(chunk).flush(
        100
        /* code.copyFromChunk */
      );
    }, "copyData");
    var copyFail = /* @__PURE__ */ __name((message) => {
      return cstringMessage(102, message);
    }, "copyFail");
    var codeOnlyBuffer = /* @__PURE__ */ __name((code) => Buffer.from([code, 0, 0, 0, 4]), "codeOnlyBuffer");
    var flushBuffer = codeOnlyBuffer(
      72
      /* code.flush */
    );
    var syncBuffer = codeOnlyBuffer(
      83
      /* code.sync */
    );
    var endBuffer = codeOnlyBuffer(
      88
      /* code.end */
    );
    var copyDoneBuffer = codeOnlyBuffer(
      99
      /* code.copyDone */
    );
    var serialize = {
      startup,
      password,
      requestSsl,
      sendSASLInitialResponseMessage,
      sendSCRAMClientFinalMessage,
      query,
      parse,
      bind,
      execute,
      describe,
      close,
      flush: /* @__PURE__ */ __name(() => flushBuffer, "flush"),
      sync: /* @__PURE__ */ __name(() => syncBuffer, "sync"),
      end: /* @__PURE__ */ __name(() => endBuffer, "end"),
      copyData,
      copyDone: /* @__PURE__ */ __name(() => copyDoneBuffer, "copyDone"),
      copyFail,
      cancel
    };
    exports.serialize = serialize;
  }
});

// node_modules/pg-protocol/dist/buffer-reader.js
var require_buffer_reader = __commonJS({
  "node_modules/pg-protocol/dist/buffer-reader.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BufferReader = void 0;
    var BufferReader = class {
      static {
        __name(this, "BufferReader");
      }
      constructor(offset = 0) {
        this.offset = offset;
        this.buffer = Buffer.allocUnsafe(0);
        this.encoding = "utf-8";
      }
      setBuffer(offset, buffer) {
        this.offset = offset;
        this.buffer = buffer;
      }
      int16() {
        const result = this.buffer.readInt16BE(this.offset);
        this.offset += 2;
        return result;
      }
      byte() {
        const result = this.buffer[this.offset];
        this.offset++;
        return result;
      }
      int32() {
        const result = this.buffer.readInt32BE(this.offset);
        this.offset += 4;
        return result;
      }
      uint32() {
        const result = this.buffer.readUInt32BE(this.offset);
        this.offset += 4;
        return result;
      }
      string(length) {
        const result = this.buffer.toString(this.encoding, this.offset, this.offset + length);
        this.offset += length;
        return result;
      }
      cstring() {
        const start = this.offset;
        let end = start;
        while (this.buffer[end++]) {
        }
        this.offset = end;
        return this.buffer.toString(this.encoding, start, end - 1);
      }
      bytes(length) {
        const result = this.buffer.slice(this.offset, this.offset + length);
        this.offset += length;
        return result;
      }
    };
    exports.BufferReader = BufferReader;
  }
});

// node_modules/pg-protocol/dist/parser.js
var require_parser = __commonJS({
  "node_modules/pg-protocol/dist/parser.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Parser = void 0;
    var messages_1 = require_messages();
    var buffer_reader_1 = require_buffer_reader();
    var CODE_LENGTH = 1;
    var LEN_LENGTH = 4;
    var HEADER_LENGTH = CODE_LENGTH + LEN_LENGTH;
    var LATEINIT_LENGTH = -1;
    var emptyBuffer = Buffer.allocUnsafe(0);
    var Parser = class {
      static {
        __name(this, "Parser");
      }
      constructor(opts) {
        this.buffer = emptyBuffer;
        this.bufferLength = 0;
        this.bufferOffset = 0;
        this.reader = new buffer_reader_1.BufferReader();
        if ((opts === null || opts === void 0 ? void 0 : opts.mode) === "binary") {
          throw new Error("Binary mode not supported yet");
        }
        this.mode = (opts === null || opts === void 0 ? void 0 : opts.mode) || "text";
      }
      parse(buffer, callback) {
        this.mergeBuffer(buffer);
        const bufferFullLength = this.bufferOffset + this.bufferLength;
        let offset = this.bufferOffset;
        while (offset + HEADER_LENGTH <= bufferFullLength) {
          const code = this.buffer[offset];
          const length = this.buffer.readUInt32BE(offset + CODE_LENGTH);
          const fullMessageLength = CODE_LENGTH + length;
          if (fullMessageLength + offset <= bufferFullLength) {
            const message = this.handlePacket(offset + HEADER_LENGTH, code, length, this.buffer);
            callback(message);
            offset += fullMessageLength;
          } else {
            break;
          }
        }
        if (offset === bufferFullLength) {
          this.buffer = emptyBuffer;
          this.bufferLength = 0;
          this.bufferOffset = 0;
        } else {
          this.bufferLength = bufferFullLength - offset;
          this.bufferOffset = offset;
        }
      }
      mergeBuffer(buffer) {
        if (this.bufferLength > 0) {
          const newLength = this.bufferLength + buffer.byteLength;
          const newFullLength = newLength + this.bufferOffset;
          if (newFullLength > this.buffer.byteLength) {
            let newBuffer;
            if (newLength <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength) {
              newBuffer = this.buffer;
            } else {
              let newBufferLength = this.buffer.byteLength * 2;
              while (newLength >= newBufferLength) {
                newBufferLength *= 2;
              }
              newBuffer = Buffer.allocUnsafe(newBufferLength);
            }
            this.buffer.copy(newBuffer, 0, this.bufferOffset, this.bufferOffset + this.bufferLength);
            this.buffer = newBuffer;
            this.bufferOffset = 0;
          }
          buffer.copy(this.buffer, this.bufferOffset + this.bufferLength);
          this.bufferLength = newLength;
        } else {
          this.buffer = buffer;
          this.bufferOffset = 0;
          this.bufferLength = buffer.byteLength;
        }
      }
      handlePacket(offset, code, length, bytes) {
        const { reader } = this;
        reader.setBuffer(offset, bytes);
        let message;
        switch (code) {
          case 50:
            message = messages_1.bindComplete;
            break;
          case 49:
            message = messages_1.parseComplete;
            break;
          case 51:
            message = messages_1.closeComplete;
            break;
          case 110:
            message = messages_1.noData;
            break;
          case 115:
            message = messages_1.portalSuspended;
            break;
          case 99:
            message = messages_1.copyDone;
            break;
          case 87:
            message = messages_1.replicationStart;
            break;
          case 73:
            message = messages_1.emptyQuery;
            break;
          case 68:
            message = parseDataRowMessage(reader);
            break;
          case 67:
            message = parseCommandCompleteMessage(reader);
            break;
          case 90:
            message = parseReadyForQueryMessage(reader);
            break;
          case 65:
            message = parseNotificationMessage(reader);
            break;
          case 82:
            message = parseAuthenticationResponse(reader, length);
            break;
          case 83:
            message = parseParameterStatusMessage(reader);
            break;
          case 75:
            message = parseBackendKeyData(reader);
            break;
          case 69:
            message = parseErrorMessage(reader, "error");
            break;
          case 78:
            message = parseErrorMessage(reader, "notice");
            break;
          case 84:
            message = parseRowDescriptionMessage(reader);
            break;
          case 116:
            message = parseParameterDescriptionMessage(reader);
            break;
          case 71:
            message = parseCopyInMessage(reader);
            break;
          case 72:
            message = parseCopyOutMessage(reader);
            break;
          case 100:
            message = parseCopyData(reader, length);
            break;
          default:
            return new messages_1.DatabaseError("received invalid response: " + code.toString(16), length, "error");
        }
        reader.setBuffer(0, emptyBuffer);
        message.length = length;
        return message;
      }
    };
    exports.Parser = Parser;
    var parseReadyForQueryMessage = /* @__PURE__ */ __name((reader) => {
      const status = reader.string(1);
      return new messages_1.ReadyForQueryMessage(LATEINIT_LENGTH, status);
    }, "parseReadyForQueryMessage");
    var parseCommandCompleteMessage = /* @__PURE__ */ __name((reader) => {
      const text = reader.cstring();
      return new messages_1.CommandCompleteMessage(LATEINIT_LENGTH, text);
    }, "parseCommandCompleteMessage");
    var parseCopyData = /* @__PURE__ */ __name((reader, length) => {
      const chunk = reader.bytes(length - 4);
      return new messages_1.CopyDataMessage(LATEINIT_LENGTH, chunk);
    }, "parseCopyData");
    var parseCopyInMessage = /* @__PURE__ */ __name((reader) => parseCopyMessage(reader, "copyInResponse"), "parseCopyInMessage");
    var parseCopyOutMessage = /* @__PURE__ */ __name((reader) => parseCopyMessage(reader, "copyOutResponse"), "parseCopyOutMessage");
    var parseCopyMessage = /* @__PURE__ */ __name((reader, messageName) => {
      const isBinary = reader.byte() !== 0;
      const columnCount = reader.int16();
      const message = new messages_1.CopyResponse(LATEINIT_LENGTH, messageName, isBinary, columnCount);
      for (let i = 0; i < columnCount; i++) {
        message.columnTypes[i] = reader.int16();
      }
      return message;
    }, "parseCopyMessage");
    var parseNotificationMessage = /* @__PURE__ */ __name((reader) => {
      const processId = reader.int32();
      const channel = reader.cstring();
      const payload = reader.cstring();
      return new messages_1.NotificationResponseMessage(LATEINIT_LENGTH, processId, channel, payload);
    }, "parseNotificationMessage");
    var parseRowDescriptionMessage = /* @__PURE__ */ __name((reader) => {
      const fieldCount = reader.int16();
      const message = new messages_1.RowDescriptionMessage(LATEINIT_LENGTH, fieldCount);
      for (let i = 0; i < fieldCount; i++) {
        message.fields[i] = parseField(reader);
      }
      return message;
    }, "parseRowDescriptionMessage");
    var parseField = /* @__PURE__ */ __name((reader) => {
      const name = reader.cstring();
      const tableID = reader.uint32();
      const columnID = reader.int16();
      const dataTypeID = reader.uint32();
      const dataTypeSize = reader.int16();
      const dataTypeModifier = reader.int32();
      const mode = reader.int16() === 0 ? "text" : "binary";
      return new messages_1.Field(name, tableID, columnID, dataTypeID, dataTypeSize, dataTypeModifier, mode);
    }, "parseField");
    var parseParameterDescriptionMessage = /* @__PURE__ */ __name((reader) => {
      const parameterCount = reader.int16();
      const message = new messages_1.ParameterDescriptionMessage(LATEINIT_LENGTH, parameterCount);
      for (let i = 0; i < parameterCount; i++) {
        message.dataTypeIDs[i] = reader.uint32();
      }
      return message;
    }, "parseParameterDescriptionMessage");
    var parseDataRowMessage = /* @__PURE__ */ __name((reader) => {
      const fieldCount = reader.int16();
      const fields = new Array(fieldCount);
      for (let i = 0; i < fieldCount; i++) {
        const len = reader.int32();
        fields[i] = len === -1 ? null : reader.string(len);
      }
      return new messages_1.DataRowMessage(LATEINIT_LENGTH, fields);
    }, "parseDataRowMessage");
    var parseParameterStatusMessage = /* @__PURE__ */ __name((reader) => {
      const name = reader.cstring();
      const value = reader.cstring();
      return new messages_1.ParameterStatusMessage(LATEINIT_LENGTH, name, value);
    }, "parseParameterStatusMessage");
    var parseBackendKeyData = /* @__PURE__ */ __name((reader) => {
      const processID = reader.int32();
      const secretKey = reader.int32();
      return new messages_1.BackendKeyDataMessage(LATEINIT_LENGTH, processID, secretKey);
    }, "parseBackendKeyData");
    var parseAuthenticationResponse = /* @__PURE__ */ __name((reader, length) => {
      const code = reader.int32();
      const message = {
        name: "authenticationOk",
        length
      };
      switch (code) {
        case 0:
          break;
        case 3:
          if (message.length === 8) {
            message.name = "authenticationCleartextPassword";
          }
          break;
        case 5:
          if (message.length === 12) {
            message.name = "authenticationMD5Password";
            const salt = reader.bytes(4);
            return new messages_1.AuthenticationMD5Password(LATEINIT_LENGTH, salt);
          }
          break;
        case 10:
          {
            message.name = "authenticationSASL";
            message.mechanisms = [];
            let mechanism;
            do {
              mechanism = reader.cstring();
              if (mechanism) {
                message.mechanisms.push(mechanism);
              }
            } while (mechanism);
          }
          break;
        case 11:
          message.name = "authenticationSASLContinue";
          message.data = reader.string(length - 8);
          break;
        case 12:
          message.name = "authenticationSASLFinal";
          message.data = reader.string(length - 8);
          break;
        default:
          throw new Error("Unknown authenticationOk message type " + code);
      }
      return message;
    }, "parseAuthenticationResponse");
    var parseErrorMessage = /* @__PURE__ */ __name((reader, name) => {
      const fields = {};
      let fieldType = reader.string(1);
      while (fieldType !== "\0") {
        fields[fieldType] = reader.cstring();
        fieldType = reader.string(1);
      }
      const messageValue = fields.M;
      const message = name === "notice" ? new messages_1.NoticeMessage(LATEINIT_LENGTH, messageValue) : new messages_1.DatabaseError(messageValue, LATEINIT_LENGTH, name);
      message.severity = fields.S;
      message.code = fields.C;
      message.detail = fields.D;
      message.hint = fields.H;
      message.position = fields.P;
      message.internalPosition = fields.p;
      message.internalQuery = fields.q;
      message.where = fields.W;
      message.schema = fields.s;
      message.table = fields.t;
      message.column = fields.c;
      message.dataType = fields.d;
      message.constraint = fields.n;
      message.file = fields.F;
      message.line = fields.L;
      message.routine = fields.R;
      return message;
    }, "parseErrorMessage");
  }
});

// node_modules/pg-protocol/dist/index.js
var require_dist4 = __commonJS({
  "node_modules/pg-protocol/dist/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DatabaseError = exports.serialize = void 0;
    exports.parse = parse;
    var messages_1 = require_messages();
    Object.defineProperty(exports, "DatabaseError", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return messages_1.DatabaseError;
    }, "get") });
    var serializer_1 = require_serializer();
    Object.defineProperty(exports, "serialize", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return serializer_1.serialize;
    }, "get") });
    var parser_1 = require_parser();
    function parse(stream, callback) {
      const parser = new parser_1.Parser();
      stream.on("data", (buffer) => parser.parse(buffer, callback));
      return new Promise((resolve) => stream.on("end", () => resolve()));
    }
    __name(parse, "parse");
  }
});

// node-built-in-modules:net
import libDefault7 from "net";
var require_net = __commonJS({
  "node-built-in-modules:net"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault7;
  }
});

// node-built-in-modules:tls
import libDefault8 from "tls";
var require_tls = __commonJS({
  "node-built-in-modules:tls"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault8;
  }
});

// node_modules/pg-cloudflare/dist/index.js
var require_dist5 = __commonJS({
  "node_modules/pg-cloudflare/dist/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CloudflareSocket = void 0;
    var events_1 = require_events();
    var CloudflareSocket = class extends events_1.EventEmitter {
      static {
        __name(this, "CloudflareSocket");
      }
      constructor(ssl) {
        super();
        this.ssl = ssl;
        this.writable = false;
        this.destroyed = false;
        this._upgrading = false;
        this._upgraded = false;
        this._cfSocket = null;
        this._cfWriter = null;
        this._cfReader = null;
      }
      setNoDelay() {
        return this;
      }
      setKeepAlive() {
        return this;
      }
      ref() {
        return this;
      }
      unref() {
        return this;
      }
      async connect(port, host, connectListener) {
        try {
          log("connecting");
          if (connectListener)
            this.once("connect", connectListener);
          const options = this.ssl ? { secureTransport: "starttls" } : {};
          const mod = await import("cloudflare:sockets");
          const connect = mod.connect;
          this._cfSocket = connect(`${host}:${port}`, options);
          this._cfWriter = this._cfSocket.writable.getWriter();
          this._addClosedHandler();
          this._cfReader = this._cfSocket.readable.getReader();
          if (this.ssl) {
            this._listenOnce().catch((e) => this.emit("error", e));
          } else {
            this._listen().catch((e) => this.emit("error", e));
          }
          await this._cfWriter.ready;
          log("socket ready");
          this.writable = true;
          this.emit("connect");
          return this;
        } catch (e) {
          this.emit("error", e);
        }
      }
      async _listen() {
        while (true) {
          log("awaiting receive from CF socket");
          const { done, value } = await this._cfReader.read();
          log("CF socket received:", done, value);
          if (done) {
            log("done");
            break;
          }
          this.emit("data", Buffer.from(value));
        }
      }
      async _listenOnce() {
        log("awaiting first receive from CF socket");
        const { done, value } = await this._cfReader.read();
        log("First CF socket received:", done, value);
        this.emit("data", Buffer.from(value));
      }
      write(data, encodingOrCallback = "utf8", callback = () => {
      }) {
        const encoding = typeof encodingOrCallback === "function" ? "utf8" : encodingOrCallback;
        if (typeof encodingOrCallback === "function")
          callback = encodingOrCallback;
        if (data.length === 0)
          return callback();
        if (typeof data === "string")
          data = Buffer.from(data, encoding);
        log("sending data direct:", data);
        this._cfWriter.write(data).then(() => {
          log("data sent");
          callback();
        }, (err) => {
          log("send error", err);
          callback(err);
        });
        return true;
      }
      end(data = Buffer.alloc(0), encoding = "utf8", callback = () => {
      }) {
        log("ending CF socket");
        this.write(data, encoding, (err) => {
          const socket = this._cfSocket;
          const closePromise = socket?.close();
          closePromise?.then(() => {
            if (this._cfSocket === socket) {
              this._cfSocket = null;
              this.emit("close");
            }
          }).catch((e) => this.emit("error", e));
          if (callback)
            callback(err);
        });
        return this;
      }
      destroy(reason) {
        log("destroying CF socket", reason);
        this.destroyed = true;
        return this.end();
      }
      startTls(options) {
        if (this._upgraded) {
          this.emit("error", "Cannot call `startTls()` more than once on a socket");
          return;
        }
        this._cfWriter.releaseLock();
        this._cfReader.releaseLock();
        this._upgrading = true;
        this._cfSocket = this._cfSocket.startTls(options);
        this._cfWriter = this._cfSocket.writable.getWriter();
        this._cfReader = this._cfSocket.readable.getReader();
        this._addClosedHandler();
        this._listen().catch((e) => this.emit("error", e));
      }
      _addClosedHandler() {
        const socket = this._cfSocket;
        socket.closed.then(() => {
          if (!this._upgrading) {
            log("CF socket closed");
            if (this._cfSocket === socket) {
              this._cfSocket = null;
              this.emit("close");
            }
          } else {
            this._upgrading = false;
            this._upgraded = true;
          }
        }).catch((e) => this.emit("error", e));
      }
    };
    exports.CloudflareSocket = CloudflareSocket;
    var debug = false;
    function dump(data) {
      if (data instanceof Uint8Array || data instanceof ArrayBuffer) {
        const buf = data instanceof Uint8Array ? Buffer.from(data) : Buffer.from(data);
        const hex = buf.toString("hex");
        const str = new TextDecoder().decode(data);
        return `
>>> STR: "${str.replace(/\n/g, "\\n")}"
>>> HEX: ${hex}
`;
      } else {
        return data;
      }
    }
    __name(dump, "dump");
    function log(...args) {
      debug && console.log(...args.map(dump));
    }
    __name(log, "log");
  }
});

// node_modules/pg/lib/stream.js
var require_stream = __commonJS({
  "node_modules/pg/lib/stream.js"(exports, module) {
    init_modules_watch_stub();
    var { getStream, getSecureStream } = getStreamFuncs();
    module.exports = {
      /**
       * Get a socket stream compatible with the current runtime environment.
       * @returns {Duplex}
       */
      getStream,
      /**
       * Get a TLS secured socket, compatible with the current environment,
       * using the socket and other settings given in `options`.
       * @returns {Duplex}
       */
      getSecureStream
    };
    function getNodejsStreamFuncs() {
      function getStream2(ssl) {
        const net = require_net();
        return new net.Socket();
      }
      __name(getStream2, "getStream");
      function getSecureStream2(options) {
        const tls = require_tls();
        return tls.connect(options);
      }
      __name(getSecureStream2, "getSecureStream");
      return {
        getStream: getStream2,
        getSecureStream: getSecureStream2
      };
    }
    __name(getNodejsStreamFuncs, "getNodejsStreamFuncs");
    function getCloudflareStreamFuncs() {
      function getStream2(ssl) {
        const { CloudflareSocket } = require_dist5();
        return new CloudflareSocket(ssl);
      }
      __name(getStream2, "getStream");
      function getSecureStream2(options) {
        options.socket.startTls(options);
        return options.socket;
      }
      __name(getSecureStream2, "getSecureStream");
      return {
        getStream: getStream2,
        getSecureStream: getSecureStream2
      };
    }
    __name(getCloudflareStreamFuncs, "getCloudflareStreamFuncs");
    function isCloudflareRuntime() {
      if (typeof navigator === "object" && navigator !== null && true) {
        return true;
      }
      if (typeof Response === "function") {
        const resp = new Response(null, { cf: { thing: true } });
        if (typeof resp.cf === "object" && resp.cf !== null && resp.cf.thing) {
          return true;
        }
      }
      return false;
    }
    __name(isCloudflareRuntime, "isCloudflareRuntime");
    function getStreamFuncs() {
      if (isCloudflareRuntime()) {
        return getCloudflareStreamFuncs();
      }
      return getNodejsStreamFuncs();
    }
    __name(getStreamFuncs, "getStreamFuncs");
  }
});

// node_modules/pg/lib/connection.js
var require_connection = __commonJS({
  "node_modules/pg/lib/connection.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var EventEmitter = require_events().EventEmitter;
    var { parse, serialize } = require_dist4();
    var stream = require_stream();
    var { getStream } = stream;
    var flushBuffer = serialize.flush();
    var syncBuffer = serialize.sync();
    var endBuffer = serialize.end();
    var Connection = class extends EventEmitter {
      static {
        __name(this, "Connection");
      }
      constructor(config) {
        super();
        config = config || {};
        this.stream = config.stream || getStream(config.ssl);
        if (typeof this.stream === "function") {
          this.stream = this.stream(config);
        }
        this._keepAlive = config.keepAlive;
        this._keepAliveInitialDelayMillis = config.keepAliveInitialDelayMillis;
        this.parsedStatements = {};
        this.submittedNamedStatements = {};
        this.ssl = config.ssl || false;
        this.sslNegotiation = config.sslNegotiation || "postgres";
        this._ending = false;
        this._emitMessage = false;
        const self2 = this;
        this.on("newListener", function(eventName) {
          if (eventName === "message") {
            self2._emitMessage = true;
          }
        });
      }
      connect(port, host) {
        const self2 = this;
        this._connecting = true;
        this.stream.setNoDelay(true);
        this.stream.connect(port, host);
        this.stream.once("connect", function() {
          if (self2._keepAlive) {
            self2.stream.setKeepAlive(true, self2._keepAliveInitialDelayMillis);
          }
          self2.emit("connect");
        });
        const reportStreamError = /* @__PURE__ */ __name(function(error) {
          if (self2._ending && (error.code === "ECONNRESET" || error.code === "EPIPE")) {
            return;
          }
          self2.emit("error", error);
        }, "reportStreamError");
        this.stream.on("error", reportStreamError);
        this.stream.on("close", function() {
          self2.emit("end");
        });
        if (!this.ssl) {
          return this.attachListeners(this.stream);
        }
        if (this.sslNegotiation === "direct") {
          return this.stream.once("connect", function() {
            self2.upgradeToSSL(host, reportStreamError);
          });
        }
        this.stream.once("data", function(buffer) {
          const responseCode = buffer.toString("utf8");
          switch (responseCode) {
            case "S":
              break;
            case "N":
              self2.stream.end();
              return self2.emit("error", new Error("The server does not support SSL connections"));
            default:
              self2.stream.end();
              return self2.emit("error", new Error("There was an error establishing an SSL connection"));
          }
          self2.upgradeToSSL(host, reportStreamError);
        });
      }
      upgradeToSSL(host, reportStreamError) {
        const self2 = this;
        const options = {
          socket: self2.stream,
          // tls.connect checks the server identity against `servername`, falling
          // back to `host` and then to 'localhost'. `servername` must stay unset
          // for IP addresses (see below), so `host` is needed to keep certificate
          // validation working when connecting to an IP address.
          host
        };
        if (self2.ssl !== true) {
          Object.assign(options, self2.ssl);
          if ("key" in self2.ssl) {
            options.key = self2.ssl.key;
          }
        }
        if (self2.sslNegotiation === "direct") {
          options.ALPNProtocols = ["postgresql"];
        }
        const net = require_net();
        if (net.isIP && net.isIP(host) === 0) {
          options.servername = host;
        }
        try {
          self2.stream = stream.getSecureStream(options);
        } catch (err) {
          return self2.emit("error", err);
        }
        self2.attachListeners(self2.stream);
        self2.stream.on("error", reportStreamError);
        self2.emit("sslconnect");
      }
      attachListeners(stream2) {
        parse(stream2, (msg) => {
          const eventName = msg.name === "error" ? "errorMessage" : msg.name;
          if (this._emitMessage) {
            this.emit("message", msg);
          }
          this.emit(eventName, msg);
        });
      }
      requestSsl() {
        this.stream.write(serialize.requestSsl());
      }
      startup(config) {
        this.stream.write(serialize.startup(config));
      }
      cancel(processID, secretKey) {
        this._send(serialize.cancel(processID, secretKey));
      }
      password(password) {
        this._send(serialize.password(password));
      }
      sendSASLInitialResponseMessage(mechanism, initialResponse) {
        this._send(serialize.sendSASLInitialResponseMessage(mechanism, initialResponse));
      }
      sendSCRAMClientFinalMessage(additionalData) {
        this._send(serialize.sendSCRAMClientFinalMessage(additionalData));
      }
      _send(buffer) {
        if (!this.stream.writable) {
          return false;
        }
        return this.stream.write(buffer);
      }
      query(text) {
        this._send(serialize.query(text));
      }
      // send parse message
      parse(query) {
        this._send(serialize.parse(query));
      }
      // send bind message
      bind(config) {
        this._send(serialize.bind(config));
      }
      // send execute message
      execute(config) {
        this._send(serialize.execute(config));
      }
      flush() {
        if (this.stream.writable) {
          this.stream.write(flushBuffer);
        }
      }
      sync() {
        this._send(syncBuffer);
      }
      ref() {
        this.stream.ref();
      }
      unref() {
        this.stream.unref();
      }
      end() {
        this._ending = true;
        if (!this._connecting || !this.stream.writable) {
          this.stream.end();
          return;
        }
        return this.stream.write(endBuffer, () => {
          this.stream.end();
        });
      }
      close(msg) {
        this._send(serialize.close(msg));
      }
      describe(msg) {
        this._send(serialize.describe(msg));
      }
      sendCopyFromChunk(chunk) {
        this._send(serialize.copyData(chunk));
      }
      endCopyFrom() {
        this._send(serialize.copyDone());
      }
      sendCopyFail(msg) {
        this._send(serialize.copyFail(msg));
      }
    };
    module.exports = Connection;
  }
});

// node-built-in-modules:path
import libDefault9 from "path";
var require_path = __commonJS({
  "node-built-in-modules:path"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault9;
  }
});

// node-built-in-modules:stream
import libDefault10 from "stream";
var require_stream2 = __commonJS({
  "node-built-in-modules:stream"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault10;
  }
});

// node-built-in-modules:string_decoder
import libDefault11 from "string_decoder";
var require_string_decoder = __commonJS({
  "node-built-in-modules:string_decoder"(exports, module) {
    init_modules_watch_stub();
    module.exports = libDefault11;
  }
});

// node_modules/split2/index.js
var require_split2 = __commonJS({
  "node_modules/split2/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var { Transform } = require_stream2();
    var { StringDecoder } = require_string_decoder();
    var kLast = /* @__PURE__ */ Symbol("last");
    var kDecoder = /* @__PURE__ */ Symbol("decoder");
    function transform(chunk, enc, cb) {
      let list;
      if (this.overflow) {
        const buf = this[kDecoder].write(chunk);
        list = buf.split(this.matcher);
        if (list.length === 1) return cb();
        list.shift();
        this.overflow = false;
      } else {
        this[kLast] += this[kDecoder].write(chunk);
        list = this[kLast].split(this.matcher);
      }
      this[kLast] = list.pop();
      for (let i = 0; i < list.length; i++) {
        try {
          push(this, this.mapper(list[i]));
        } catch (error) {
          return cb(error);
        }
      }
      this.overflow = this[kLast].length > this.maxLength;
      if (this.overflow && !this.skipOverflow) {
        cb(new Error("maximum buffer reached"));
        return;
      }
      cb();
    }
    __name(transform, "transform");
    function flush(cb) {
      this[kLast] += this[kDecoder].end();
      if (this[kLast]) {
        try {
          push(this, this.mapper(this[kLast]));
        } catch (error) {
          return cb(error);
        }
      }
      cb();
    }
    __name(flush, "flush");
    function push(self2, val) {
      if (val !== void 0) {
        self2.push(val);
      }
    }
    __name(push, "push");
    function noop(incoming) {
      return incoming;
    }
    __name(noop, "noop");
    function split(matcher, mapper, options) {
      matcher = matcher || /\r?\n/;
      mapper = mapper || noop;
      options = options || {};
      switch (arguments.length) {
        case 1:
          if (typeof matcher === "function") {
            mapper = matcher;
            matcher = /\r?\n/;
          } else if (typeof matcher === "object" && !(matcher instanceof RegExp) && !matcher[Symbol.split]) {
            options = matcher;
            matcher = /\r?\n/;
          }
          break;
        case 2:
          if (typeof matcher === "function") {
            options = mapper;
            mapper = matcher;
            matcher = /\r?\n/;
          } else if (typeof mapper === "object") {
            options = mapper;
            mapper = noop;
          }
      }
      options = Object.assign({}, options);
      options.autoDestroy = true;
      options.transform = transform;
      options.flush = flush;
      options.readableObjectMode = true;
      const stream = new Transform(options);
      stream[kLast] = "";
      stream[kDecoder] = new StringDecoder("utf8");
      stream.matcher = matcher;
      stream.mapper = mapper;
      stream.maxLength = options.maxLength;
      stream.skipOverflow = options.skipOverflow || false;
      stream.overflow = false;
      stream._destroy = function(err, cb) {
        this._writableState.errorEmitted = false;
        cb(err);
      };
      return stream;
    }
    __name(split, "split");
    module.exports = split;
  }
});

// node_modules/pgpass/lib/helper.js
var require_helper = __commonJS({
  "node_modules/pgpass/lib/helper.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var path = require_path();
    var Stream = require_stream2().Stream;
    var split = require_split2();
    var util = require_util();
    var defaultPort = 5432;
    var isWin = process.platform === "win32";
    var warnStream = process.stderr;
    var S_IRWXG = 56;
    var S_IRWXO = 7;
    var S_IFMT = 61440;
    var S_IFREG = 32768;
    function isRegFile(mode) {
      return (mode & S_IFMT) == S_IFREG;
    }
    __name(isRegFile, "isRegFile");
    var fieldNames = ["host", "port", "database", "user", "password"];
    var nrOfFields = fieldNames.length;
    var passKey = fieldNames[nrOfFields - 1];
    function warn() {
      var isWritable = warnStream instanceof Stream && true === warnStream.writable;
      if (isWritable) {
        var args = Array.prototype.slice.call(arguments).concat("\n");
        warnStream.write(util.format.apply(util, args));
      }
    }
    __name(warn, "warn");
    Object.defineProperty(module.exports, "isWin", {
      get: /* @__PURE__ */ __name(function() {
        return isWin;
      }, "get"),
      set: /* @__PURE__ */ __name(function(val) {
        isWin = val;
      }, "set")
    });
    module.exports.warnTo = function(stream) {
      var old = warnStream;
      warnStream = stream;
      return old;
    };
    module.exports.getFileName = function(rawEnv) {
      var env = rawEnv || process.env;
      var file = env.PGPASSFILE || (isWin ? path.join(env.APPDATA || "./", "postgresql", "pgpass.conf") : path.join(env.HOME || "./", ".pgpass"));
      return file;
    };
    module.exports.usePgPass = function(stats, fname) {
      if (Object.prototype.hasOwnProperty.call(process.env, "PGPASSWORD")) {
        return false;
      }
      if (isWin) {
        return true;
      }
      fname = fname || "<unkn>";
      if (!isRegFile(stats.mode)) {
        warn('WARNING: password file "%s" is not a plain file', fname);
        return false;
      }
      if (stats.mode & (S_IRWXG | S_IRWXO)) {
        warn('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', fname);
        return false;
      }
      return true;
    };
    var matcher = module.exports.match = function(connInfo, entry) {
      return fieldNames.slice(0, -1).reduce(function(prev, field, idx) {
        if (idx == 1) {
          if (Number(connInfo[field] || defaultPort) === Number(entry[field])) {
            return prev && true;
          }
        }
        return prev && (entry[field] === "*" || entry[field] === connInfo[field]);
      }, true);
    };
    module.exports.getPassword = function(connInfo, stream, cb) {
      var pass;
      var lineStream = stream.pipe(split());
      function onLine(line) {
        var entry = parseLine(line);
        if (entry && isValidEntry(entry) && matcher(connInfo, entry)) {
          pass = entry[passKey];
          lineStream.end();
        }
      }
      __name(onLine, "onLine");
      var onEnd = /* @__PURE__ */ __name(function() {
        stream.destroy();
        cb(pass);
      }, "onEnd");
      var onErr = /* @__PURE__ */ __name(function(err) {
        stream.destroy();
        warn("WARNING: error on reading file: %s", err);
        cb(void 0);
      }, "onErr");
      stream.on("error", onErr);
      lineStream.on("data", onLine).on("end", onEnd).on("error", onErr);
    };
    var parseLine = module.exports.parseLine = function(line) {
      if (line.length < 11 || line.match(/^\s+#/)) {
        return null;
      }
      var curChar = "";
      var prevChar = "";
      var fieldIdx = 0;
      var startIdx = 0;
      var endIdx = 0;
      var obj = {};
      var isLastField = false;
      var addToObj = /* @__PURE__ */ __name(function(idx, i0, i1) {
        var field = line.substring(i0, i1);
        if (!Object.hasOwnProperty.call(process.env, "PGPASS_NO_DEESCAPE")) {
          field = field.replace(/\\([:\\])/g, "$1");
        }
        obj[fieldNames[idx]] = field;
      }, "addToObj");
      for (var i = 0; i < line.length - 1; i += 1) {
        curChar = line.charAt(i + 1);
        prevChar = line.charAt(i);
        isLastField = fieldIdx == nrOfFields - 1;
        if (isLastField) {
          addToObj(fieldIdx, startIdx);
          break;
        }
        if (i >= 0 && curChar == ":" && prevChar !== "\\") {
          addToObj(fieldIdx, startIdx, i + 1);
          startIdx = i + 2;
          fieldIdx += 1;
        }
      }
      obj = Object.keys(obj).length === nrOfFields ? obj : null;
      return obj;
    };
    var isValidEntry = module.exports.isValidEntry = function(entry) {
      var rules = {
        // host
        0: function(x) {
          return x.length > 0;
        },
        // port
        1: function(x) {
          if (x === "*") {
            return true;
          }
          x = Number(x);
          return isFinite(x) && x > 0 && x < 9007199254740992 && Math.floor(x) === x;
        },
        // database
        2: function(x) {
          return x.length > 0;
        },
        // username
        3: function(x) {
          return x.length > 0;
        },
        // password
        4: function(x) {
          return x.length > 0;
        }
      };
      for (var idx = 0; idx < fieldNames.length; idx += 1) {
        var rule = rules[idx];
        var value = entry[fieldNames[idx]] || "";
        var res = rule(value);
        if (!res) {
          return false;
        }
      }
      return true;
    };
  }
});

// node_modules/pgpass/lib/index.js
var require_lib = __commonJS({
  "node_modules/pgpass/lib/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var path = require_path();
    var fs = require_fs();
    var helper = require_helper();
    module.exports = function(connInfo, cb) {
      var file = helper.getFileName();
      fs.stat(file, function(err, stat) {
        if (err || !helper.usePgPass(stat, file)) {
          return cb(void 0);
        }
        var st = fs.createReadStream(file);
        helper.getPassword(connInfo, st, cb);
      });
    };
    module.exports.warnTo = helper.warnTo;
  }
});

// node_modules/pg/lib/client.js
var require_client = __commonJS({
  "node_modules/pg/lib/client.js"(exports, module) {
    init_modules_watch_stub();
    var EventEmitter = require_events().EventEmitter;
    var utils = require_utils();
    var nodeUtils = require_util();
    var sasl = require_sasl();
    var TypeOverrides = require_type_overrides();
    var ConnectionParameters = require_connection_parameters();
    var Query = require_query();
    var defaults = require_defaults();
    var Connection = require_connection();
    var crypto2 = require_utils2();
    var activeQueryDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Client.activeQuery is deprecated and will be removed in pg@9.0"
    );
    var queryQueueDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Client.queryQueue is deprecated and will be removed in pg@9.0."
    );
    var pgPassDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "pgpass support is deprecated and will be removed in pg@9.0. You can provide an async function as the password property to the Client/Pool constructor that returns a password instead. Within this function you can call the pgpass module in your own code."
    );
    var byoPromiseDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Passing a custom Promise implementation to the Client/Pool constructor is deprecated and will be removed in pg@9.0."
    );
    var queryQueueLengthDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Calling client.query() when the client is already executing a query is deprecated and will be removed in pg@9.0. Use async/await or an external async flow control mechanism instead."
    );
    function coerceNumberOrDefault(value, defaultValue) {
      if (typeof value === "number") {
        return Number.isFinite(value) ? value : defaultValue;
      }
      if (typeof value === "string" && value.trim() !== "") {
        const n = Number(value);
        return Number.isFinite(n) ? n : defaultValue;
      }
      return defaultValue;
    }
    __name(coerceNumberOrDefault, "coerceNumberOrDefault");
    var Client = class extends EventEmitter {
      static {
        __name(this, "Client");
      }
      constructor(config) {
        super();
        this.connectionParameters = new ConnectionParameters(config);
        this.user = this.connectionParameters.user;
        this.database = this.connectionParameters.database;
        this.port = this.connectionParameters.port;
        this.host = this.connectionParameters.host;
        Object.defineProperty(this, "password", {
          configurable: true,
          enumerable: false,
          writable: true,
          value: this.connectionParameters.password
        });
        this.replication = this.connectionParameters.replication;
        const c = config || {};
        if (c.Promise) {
          byoPromiseDeprecationNotice();
        }
        this._Promise = c.Promise || global.Promise;
        this._types = new TypeOverrides(c.types);
        this._ending = false;
        this._ended = false;
        this._connecting = false;
        this._connected = false;
        this._connectionError = false;
        this._queryable = true;
        this._activeQuery = null;
        this._txStatus = null;
        this.enableChannelBinding = Boolean(c.enableChannelBinding);
        this.scramMaxIterations = coerceNumberOrDefault(c.scramMaxIterations, sasl.DEFAULT_MAX_SCRAM_ITERATIONS);
        this.connection = c.connection || new Connection({
          stream: c.stream,
          ssl: this.connectionParameters.ssl,
          sslNegotiation: this.connectionParameters.sslnegotiation,
          keepAlive: c.keepAlive || false,
          keepAliveInitialDelayMillis: c.keepAliveInitialDelayMillis || 0,
          encoding: this.connectionParameters.client_encoding || "utf8"
        });
        this._queryQueue = [];
        this._sentQueryQueue = [];
        this.pipeline = Boolean(c.pipeline);
        this.binary = c.binary || defaults.binary;
        this.processID = null;
        this.secretKey = null;
        this.ssl = this.connectionParameters.ssl || false;
        this.sslNegotiation = this.connectionParameters.sslnegotiation || "postgres";
        if (this.ssl && this.ssl.key) {
          Object.defineProperty(this.ssl, "key", {
            enumerable: false
          });
        }
        this._connectionTimeoutMillis = c.connectionTimeoutMillis || 0;
      }
      get activeQuery() {
        activeQueryDeprecationNotice();
        return this._activeQuery;
      }
      set activeQuery(val) {
        activeQueryDeprecationNotice();
        this._activeQuery = val;
      }
      _getActiveQuery() {
        return this._activeQuery;
      }
      _errorAllQueries(err) {
        const enqueueError = /* @__PURE__ */ __name((query) => {
          process.nextTick(() => {
            query.handleError(err, this.connection);
          });
        }, "enqueueError");
        const activeQuery = this._getActiveQuery();
        if (activeQuery) {
          enqueueError(activeQuery);
          this._activeQuery = null;
        }
        this._sentQueryQueue.forEach(enqueueError);
        this._sentQueryQueue.length = 0;
        this._queryQueue.forEach(enqueueError);
        this._queryQueue.length = 0;
      }
      _connect(callback) {
        const self2 = this;
        const con = this.connection;
        this._connectionCallback = callback;
        if (this._connecting || this._connected) {
          const err = new Error("Client has already been connected. You cannot reuse a client.");
          process.nextTick(() => {
            callback(err);
          });
          return;
        }
        this._connecting = true;
        if (this._connectionTimeoutMillis > 0) {
          this.connectionTimeoutHandle = setTimeout(() => {
            con._ending = true;
            con.stream.destroy(new Error("timeout expired"));
          }, this._connectionTimeoutMillis);
          if (this.connectionTimeoutHandle.unref) {
            this.connectionTimeoutHandle.unref();
          }
        }
        if (this.host && this.host.indexOf("/") === 0) {
          con.connect(this.host + "/.s.PGSQL." + this.port);
        } else {
          con.connect(this.port, this.host);
        }
        con.on("connect", function() {
          if (self2.ssl) {
            if (self2.sslNegotiation !== "direct") {
              con.requestSsl();
            }
          } else {
            con.startup(self2.getStartupConf());
          }
        });
        con.on("sslconnect", function() {
          con.startup(self2.getStartupConf());
        });
        this._attachListeners(con);
        con.once("end", () => {
          const error = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
          clearTimeout(this.connectionTimeoutHandle);
          this._errorAllQueries(error);
          this._ended = true;
          if (!this._ending) {
            if (this._connecting && !this._connectionError) {
              if (this._connectionCallback) {
                this._connectionCallback(error);
              } else {
                this._handleErrorEvent(error);
              }
            } else if (!this._connectionError) {
              this._handleErrorEvent(error);
            }
          }
          process.nextTick(() => {
            this.emit("end");
          });
        });
      }
      connect(callback) {
        if (callback) {
          this._connect(callback);
          return;
        }
        return new this._Promise((resolve, reject) => {
          this._connect((error) => {
            if (error) {
              reject(error);
            } else {
              resolve(this);
            }
          });
        });
      }
      _attachListeners(con) {
        con.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this));
        con.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this));
        con.on("authenticationSASL", this._handleAuthSASL.bind(this));
        con.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this));
        con.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this));
        con.on("backendKeyData", this._handleBackendKeyData.bind(this));
        con.on("error", this._handleErrorEvent.bind(this));
        con.on("errorMessage", this._handleErrorMessage.bind(this));
        con.on("readyForQuery", this._handleReadyForQuery.bind(this));
        con.on("notice", this._handleNotice.bind(this));
        con.on("rowDescription", this._handleRowDescription.bind(this));
        con.on("dataRow", this._handleDataRow.bind(this));
        con.on("portalSuspended", this._handlePortalSuspended.bind(this));
        con.on("emptyQuery", this._handleEmptyQuery.bind(this));
        con.on("commandComplete", this._handleCommandComplete.bind(this));
        con.on("parseComplete", this._handleParseComplete.bind(this));
        con.on("copyInResponse", this._handleCopyInResponse.bind(this));
        con.on("copyData", this._handleCopyData.bind(this));
        con.on("notification", this._handleNotification.bind(this));
      }
      _getPassword(cb) {
        const con = this.connection;
        if (typeof this.password === "function") {
          this._Promise.resolve().then(() => this.password(this.connectionParameters)).then((pass) => {
            if (pass !== void 0) {
              if (typeof pass !== "string") {
                con.emit("error", new TypeError("Password must be a string"));
                return;
              }
              this.connectionParameters.password = this.password = pass;
            } else {
              this.connectionParameters.password = this.password = null;
            }
            cb();
          }).catch((err) => {
            con.emit("error", err);
          });
        } else if (this.password !== null) {
          cb();
        } else {
          try {
            const pgPass = require_lib();
            pgPass(this.connectionParameters, (pass) => {
              if (void 0 !== pass) {
                pgPassDeprecationNotice();
                this.connectionParameters.password = this.password = pass;
              }
              cb();
            });
          } catch (e) {
            this.emit("error", e);
          }
        }
      }
      _handleAuthCleartextPassword(msg) {
        this._getPassword(() => {
          this.connection.password(this.password);
        });
      }
      _handleAuthMD5Password(msg) {
        this._getPassword(async () => {
          try {
            const hashedPassword = await crypto2.postgresMd5PasswordHash(this.user, this.password, msg.salt);
            this.connection.password(hashedPassword);
          } catch (e) {
            this.emit("error", e);
          }
        });
      }
      _handleAuthSASL(msg) {
        this._getPassword(() => {
          try {
            this.saslSession = sasl.startSession(
              msg.mechanisms,
              this.enableChannelBinding && this.connection.stream,
              this.scramMaxIterations
            );
            this.connection.sendSASLInitialResponseMessage(this.saslSession.mechanism, this.saslSession.response);
          } catch (err) {
            this.connection.emit("error", err);
          }
        });
      }
      async _handleAuthSASLContinue(msg) {
        try {
          await sasl.continueSession(
            this.saslSession,
            this.password,
            msg.data,
            this.enableChannelBinding && this.connection.stream
          );
          this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
        } catch (err) {
          this.connection.emit("error", err);
        }
      }
      _handleAuthSASLFinal(msg) {
        try {
          sasl.finalizeSession(this.saslSession, msg.data);
          this.saslSession = null;
        } catch (err) {
          this.connection.emit("error", err);
        }
      }
      _handleBackendKeyData(msg) {
        this.processID = msg.processID;
        this.secretKey = msg.secretKey;
      }
      _handleReadyForQuery(msg) {
        if (this._connecting) {
          this._connecting = false;
          this._connected = true;
          clearTimeout(this.connectionTimeoutHandle);
          if (this._connectionCallback) {
            this._connectionCallback(null, this);
            this._connectionCallback = null;
          }
          this.emit("connect");
        }
        const activeQuery = this._getActiveQuery();
        this._activeQuery = null;
        this._txStatus = msg?.status ?? null;
        this.readyForQuery = true;
        if (activeQuery) {
          activeQuery.handleReadyForQuery(this.connection);
        }
        this._pulseQueryQueue();
      }
      // if we receive an error event or error message
      // during the connection process we handle it here
      _handleErrorWhileConnecting(err) {
        if (this._connectionError) {
          return;
        }
        this._connectionError = true;
        clearTimeout(this.connectionTimeoutHandle);
        if (this._connectionCallback) {
          return this._connectionCallback(err);
        }
        this.emit("error", err);
      }
      // if we're connected and we receive an error event from the connection
      // this means the socket is dead - do a hard abort of all queries and emit
      // the socket error on the client as well
      _handleErrorEvent(err) {
        if (this._connecting) {
          return this._handleErrorWhileConnecting(err);
        }
        this._queryable = false;
        this._errorAllQueries(err);
        this.emit("error", err);
      }
      // handle error messages from the postgres backend
      _handleErrorMessage(msg) {
        if (this._connecting) {
          return this._handleErrorWhileConnecting(msg);
        }
        const activeQuery = this._getActiveQuery();
        if (!activeQuery) {
          this._handleErrorEvent(msg);
          return;
        }
        this._activeQuery = null;
        if (activeQuery.name) {
          delete this.connection.submittedNamedStatements[activeQuery.name];
        }
        activeQuery.handleError(msg, this.connection);
      }
      _handleRowDescription(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected rowDescription message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handleRowDescription(msg);
      }
      _handleDataRow(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected dataRow message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handleDataRow(msg);
      }
      _handlePortalSuspended(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected portalSuspended message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handlePortalSuspended(this.connection);
      }
      _handleEmptyQuery(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected emptyQuery message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handleEmptyQuery(this.connection);
      }
      _handleCommandComplete(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected commandComplete message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handleCommandComplete(msg, this.connection);
      }
      _handleParseComplete() {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected parseComplete message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        if (activeQuery.name) {
          this.connection.parsedStatements[activeQuery.name] = activeQuery.text;
          delete this.connection.submittedNamedStatements[activeQuery.name];
        }
      }
      _handleCopyInResponse(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected copyInResponse message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handleCopyInResponse(this.connection);
      }
      _handleCopyData(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error = new Error("Received unexpected copyData message from backend.");
          this._handleErrorEvent(error);
          return;
        }
        activeQuery.handleCopyData(msg, this.connection);
      }
      _handleNotification(msg) {
        this.emit("notification", msg);
      }
      _handleNotice(msg) {
        this.emit("notice", msg);
      }
      getStartupConf() {
        const params = this.connectionParameters;
        const data = {
          user: params.user,
          database: params.database
        };
        const appName = params.application_name || params.fallback_application_name;
        if (appName) {
          data.application_name = appName;
        }
        if (params.replication) {
          data.replication = "" + params.replication;
        }
        if (params.statement_timeout) {
          data.statement_timeout = String(parseInt(params.statement_timeout, 10));
        }
        if (params.lock_timeout) {
          data.lock_timeout = String(parseInt(params.lock_timeout, 10));
        }
        if (params.idle_in_transaction_session_timeout) {
          data.idle_in_transaction_session_timeout = String(parseInt(params.idle_in_transaction_session_timeout, 10));
        }
        if (params.options) {
          data.options = params.options;
        }
        return data;
      }
      cancel(client, query) {
        if (client.activeQuery === query) {
          const con = this.connection;
          if (this.host && this.host.indexOf("/") === 0) {
            con.connect(this.host + "/.s.PGSQL." + this.port);
          } else {
            con.connect(this.port, this.host);
          }
          con.on("connect", function() {
            con.cancel(client.processID, client.secretKey);
          });
        } else if (client._queryQueue.indexOf(query) !== -1) {
          client._queryQueue.splice(client._queryQueue.indexOf(query), 1);
        } else if (client._sentQueryQueue.indexOf(query) !== -1) {
          query.callback = () => {
          };
        }
      }
      setTypeParser(oid, format, parseFn) {
        return this._types.setTypeParser(oid, format, parseFn);
      }
      getTypeParser(oid, format) {
        return this._types.getTypeParser(oid, format);
      }
      // escapeIdentifier and escapeLiteral moved to utility functions & exported
      // on PG
      // re-exported here for backwards compatibility
      escapeIdentifier(str) {
        return utils.escapeIdentifier(str);
      }
      escapeLiteral(str) {
        return utils.escapeLiteral(str);
      }
      _pulseQueryQueue() {
        if (this.pipeline) {
          this._pulsePipelinedQueryQueue();
          return;
        }
        if (this.readyForQuery === true) {
          this._activeQuery = this._queryQueue.shift();
          const activeQuery = this._getActiveQuery();
          if (activeQuery) {
            this.readyForQuery = false;
            this.hasExecuted = true;
            const queryError = activeQuery.submit(this.connection);
            if (queryError) {
              process.nextTick(() => {
                activeQuery.handleError(queryError, this.connection);
                this.readyForQuery = true;
                this._pulseQueryQueue();
              });
            }
          } else if (this.hasExecuted) {
            this._activeQuery = null;
            this.emit("drain");
          }
        }
      }
      _pulsePipelinedQueryQueue() {
        if (!this._connected || !this._queryable) {
          return;
        }
        while (this._queryQueue.length > 0) {
          const query = this._queryQueue.shift();
          this.hasExecuted = true;
          const queryError = query.submit(this.connection);
          if (queryError) {
            process.nextTick(() => {
              query.handleError(queryError, this.connection);
            });
            continue;
          }
          this._sentQueryQueue.push(query);
        }
        if (this.readyForQuery && !this._activeQuery && this._sentQueryQueue.length > 0) {
          this._activeQuery = this._sentQueryQueue.shift();
          this.readyForQuery = false;
        }
        if (!this._activeQuery && this._sentQueryQueue.length === 0 && this._queryQueue.length === 0 && this.hasExecuted) {
          this.emit("drain");
        }
      }
      query(config, values, callback) {
        let query;
        let result;
        if (config == null) {
          throw new TypeError("Client was passed a null or undefined query");
        }
        if (typeof config.submit === "function") {
          result = query = config;
          if (!query.callback) {
            if (typeof values === "function") {
              query.callback = values;
            } else if (callback) {
              query.callback = callback;
            }
          }
        } else {
          query = new Query(config, values, callback);
          if (!query.callback) {
            result = new this._Promise((resolve, reject) => {
              query.callback = (err, res) => err ? reject(err) : resolve(res);
            }).catch((err) => {
              Error.captureStackTrace(err);
              throw err;
            });
          } else if (typeof query.callback !== "function") {
            throw new TypeError("callback is not a function");
          }
        }
        const readTimeout = config.query_timeout || this.connectionParameters.query_timeout;
        if (readTimeout) {
          const queryCallback = query.callback || (() => {
          });
          const readTimeoutTimer = setTimeout(() => {
            const error = new Error("Query read timeout");
            process.nextTick(() => {
              query.handleError(error, this.connection);
            });
            queryCallback(error);
            query.callback = () => {
            };
            const index = this._queryQueue.indexOf(query);
            if (index > -1) {
              this._queryQueue.splice(index, 1);
            } else if (this.pipeline) {
              this.connection.stream.destroy();
              return;
            }
            this._pulseQueryQueue();
          }, readTimeout);
          query.callback = (err, res) => {
            clearTimeout(readTimeoutTimer);
            queryCallback(err, res);
          };
        }
        if (this.binary && !query.binary) {
          query.binary = true;
        }
        if (query._result && !query._result._types) {
          query._result._types = this._types;
        }
        if (this.pipeline) {
          const portalQuery = typeof config.submit === "function" && !(query instanceof Query) ? "Custom query classes such as pg-cursor and pg-query-stream are" : query.rows ? "The `rows` option is" : null;
          if (portalQuery) {
            process.nextTick(() => {
              query.handleError(new Error(`${portalQuery} not supported in pipeline mode`), this.connection);
            });
            return result;
          }
        }
        if (!this._queryable) {
          process.nextTick(() => {
            query.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
          });
          return result;
        }
        if (this._ending) {
          process.nextTick(() => {
            query.handleError(new Error("Client was closed and is not queryable"), this.connection);
          });
          return result;
        }
        if (this._queryQueue.length > 0 && !this.pipeline) {
          queryQueueLengthDeprecationNotice();
        }
        this._queryQueue.push(query);
        this._pulseQueryQueue();
        return result;
      }
      ref() {
        this.connection.ref();
      }
      unref() {
        this.connection.unref();
      }
      getTransactionStatus() {
        return this._txStatus;
      }
      end(cb) {
        this._ending = true;
        if (!this.connection._connecting || this._ended) {
          if (cb) {
            cb();
            return;
          } else {
            return this._Promise.resolve();
          }
        }
        if (!this._queryable) {
          this.connection.stream.destroy();
        } else if (this.pipeline && (this._getActiveQuery() || this._sentQueryQueue.length > 0 || this._queryQueue.length > 0)) {
          this.once("drain", () => this.connection.end());
        } else if (this._getActiveQuery()) {
          this.connection.stream.destroy();
        } else {
          this.connection.end();
        }
        if (cb) {
          this.connection.once("end", cb);
        } else {
          return new this._Promise((resolve) => {
            this.connection.once("end", resolve);
          });
        }
      }
      get queryQueue() {
        queryQueueDeprecationNotice();
        return this._queryQueue;
      }
    };
    Client.Query = Query;
    module.exports = Client;
  }
});

// node_modules/pg-pool/index.js
var require_pg_pool = __commonJS({
  "node_modules/pg-pool/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var EventEmitter = require_events().EventEmitter;
    var NOOP = /* @__PURE__ */ __name(function() {
    }, "NOOP");
    var removeWhere = /* @__PURE__ */ __name((list, predicate) => {
      const i = list.findIndex(predicate);
      return i === -1 ? void 0 : list.splice(i, 1)[0];
    }, "removeWhere");
    var IdleItem = class {
      static {
        __name(this, "IdleItem");
      }
      constructor(client, idleListener, timeoutId) {
        this.client = client;
        this.idleListener = idleListener;
        this.timeoutId = timeoutId;
      }
    };
    var PendingItem = class {
      static {
        __name(this, "PendingItem");
      }
      constructor(callback) {
        this.callback = callback;
      }
    };
    function throwOnDoubleRelease() {
      throw new Error("Release called on client which has already been released to the pool.");
    }
    __name(throwOnDoubleRelease, "throwOnDoubleRelease");
    function promisify(Promise2, callback) {
      if (callback) {
        return { callback, result: void 0 };
      }
      let rej;
      let res;
      const cb = /* @__PURE__ */ __name(function(err, client) {
        err ? rej(err) : res(client);
      }, "cb");
      const result = new Promise2(function(resolve, reject) {
        res = resolve;
        rej = reject;
      }).catch((err) => {
        Error.captureStackTrace(err);
        throw err;
      });
      return { callback: cb, result };
    }
    __name(promisify, "promisify");
    function makeIdleListener(pool, client) {
      return /* @__PURE__ */ __name(function idleListener(err) {
        err.client = client;
        client.removeListener("error", idleListener);
        client.on("error", () => {
          pool.log("additional client error after disconnection due to error", err);
        });
        pool._remove(client);
        pool.emit("error", err, client);
      }, "idleListener");
    }
    __name(makeIdleListener, "makeIdleListener");
    var Pool = class extends EventEmitter {
      static {
        __name(this, "Pool");
      }
      constructor(options, Client) {
        super();
        this.options = Object.assign({}, options);
        if (options != null && "password" in options) {
          Object.defineProperty(this.options, "password", {
            configurable: true,
            enumerable: false,
            writable: true,
            value: options.password
          });
        }
        if (options != null && options.ssl && options.ssl.key) {
          Object.defineProperty(this.options.ssl, "key", {
            enumerable: false
          });
        }
        this.options.max = this.options.max || this.options.poolSize || 10;
        this.options.min = this.options.min || 0;
        this.options.maxUses = this.options.maxUses || Infinity;
        this.options.allowExitOnIdle = this.options.allowExitOnIdle || false;
        this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0;
        this.log = this.options.log || function() {
        };
        this.Client = this.options.Client || Client || require_lib2().Client;
        this.Promise = this.options.Promise || global.Promise;
        if (typeof this.options.idleTimeoutMillis === "undefined") {
          this.options.idleTimeoutMillis = 1e4;
        }
        this._clients = [];
        this._idle = [];
        this._expired = /* @__PURE__ */ new WeakSet();
        this._pendingQueue = [];
        this._endCallback = void 0;
        this.ending = false;
        this.ended = false;
      }
      _promiseTry(f) {
        const Promise2 = this.Promise;
        if (typeof Promise2.try === "function") {
          return Promise2.try(f);
        }
        return new Promise2((resolve) => resolve(f()));
      }
      _isFull() {
        return this._clients.length >= this.options.max;
      }
      _isAboveMin() {
        return this._clients.length > this.options.min;
      }
      _pulseQueue() {
        this.log("pulse queue");
        if (this.ended) {
          this.log("pulse queue ended");
          return;
        }
        if (this.ending) {
          this.log("pulse queue on ending");
          if (this._idle.length) {
            this._idle.slice().map((item) => {
              this._remove(item.client);
            });
          }
          if (!this._clients.length) {
            this.ended = true;
            this._endCallback();
          }
          return;
        }
        if (!this._pendingQueue.length) {
          this.log("no queued requests");
          return;
        }
        if (!this._idle.length && this._isFull()) {
          return;
        }
        const pendingItem = this._pendingQueue.shift();
        if (this._idle.length) {
          const idleItem = this._idle.pop();
          clearTimeout(idleItem.timeoutId);
          const client = idleItem.client;
          client.ref && client.ref();
          const idleListener = idleItem.idleListener;
          return this._acquireClient(client, pendingItem, idleListener, false);
        }
        if (!this._isFull()) {
          return this.newClient(pendingItem);
        }
        throw new Error("unexpected condition");
      }
      _remove(client, callback) {
        const removed = removeWhere(this._idle, (item) => item.client === client);
        if (removed !== void 0) {
          clearTimeout(removed.timeoutId);
        }
        this._clients = this._clients.filter((c) => c !== client);
        const context = this;
        client.end(() => {
          context.emit("remove", client);
          if (typeof callback === "function") {
            callback();
          }
        });
      }
      connect(cb) {
        if (this.ending) {
          const err = new Error("Cannot use a pool after calling end on the pool");
          return cb ? cb(err) : this.Promise.reject(err);
        }
        const response = promisify(this.Promise, cb);
        const result = response.result;
        if (this._isFull() || this._idle.length) {
          if (this._idle.length) {
            process.nextTick(() => this._pulseQueue());
          }
          if (!this.options.connectionTimeoutMillis) {
            this._pendingQueue.push(new PendingItem(response.callback));
            return result;
          }
          const queueCallback = /* @__PURE__ */ __name((err, res, done) => {
            clearTimeout(tid);
            response.callback(err, res, done);
          }, "queueCallback");
          const pendingItem = new PendingItem(queueCallback);
          const tid = setTimeout(() => {
            removeWhere(this._pendingQueue, (i) => i.callback === queueCallback);
            pendingItem.timedOut = true;
            response.callback(new Error("timeout exceeded when trying to connect"));
          }, this.options.connectionTimeoutMillis);
          if (tid.unref) {
            tid.unref();
          }
          this._pendingQueue.push(pendingItem);
          return result;
        }
        this.newClient(new PendingItem(response.callback));
        return result;
      }
      newClient(pendingItem) {
        const client = new this.Client(this.options);
        this._clients.push(client);
        const idleListener = makeIdleListener(this, client);
        this.log("checking client timeout");
        let tid;
        let timeoutHit = false;
        if (this.options.connectionTimeoutMillis) {
          tid = setTimeout(() => {
            if (client.connection) {
              this.log("ending client due to timeout");
              timeoutHit = true;
              client.connection.stream.destroy();
            } else if (!client.isConnected()) {
              this.log("ending client due to timeout");
              timeoutHit = true;
              client.end();
            }
          }, this.options.connectionTimeoutMillis);
        }
        this.log("connecting new client");
        client.connect((err) => {
          if (tid) {
            clearTimeout(tid);
          }
          client.on("error", idleListener);
          if (err) {
            this.log("client failed to connect", err);
            this._clients = this._clients.filter((c) => c !== client);
            if (timeoutHit) {
              err = new Error("Connection terminated due to connection timeout", { cause: err });
            }
            this._pulseQueue();
            if (!pendingItem.timedOut) {
              pendingItem.callback(err, void 0, NOOP);
            }
          } else {
            this.log("new client connected");
            if (this.options.onConnect) {
              this._promiseTry(() => this.options.onConnect(client)).then(
                () => {
                  this._afterConnect(client, pendingItem, idleListener);
                },
                (hookErr) => {
                  this._clients = this._clients.filter((c) => c !== client);
                  client.end(() => {
                    this._pulseQueue();
                    if (!pendingItem.timedOut) {
                      pendingItem.callback(hookErr, void 0, NOOP);
                    }
                  });
                }
              );
              return;
            }
            return this._afterConnect(client, pendingItem, idleListener);
          }
        });
      }
      _afterConnect(client, pendingItem, idleListener) {
        if (this.options.maxLifetimeSeconds !== 0) {
          const maxLifetimeTimeout = setTimeout(() => {
            this.log("ending client due to expired lifetime");
            this._expired.add(client);
            const idleIndex = this._idle.findIndex((idleItem) => idleItem.client === client);
            if (idleIndex !== -1) {
              this._acquireClient(
                client,
                new PendingItem((err, client2, clientRelease) => clientRelease()),
                idleListener,
                false
              );
            }
          }, this.options.maxLifetimeSeconds * 1e3);
          maxLifetimeTimeout.unref();
          client.once("end", () => clearTimeout(maxLifetimeTimeout));
        }
        return this._acquireClient(client, pendingItem, idleListener, true);
      }
      // acquire a client for a pending work item
      _acquireClient(client, pendingItem, idleListener, isNew) {
        if (isNew) {
          this.emit("connect", client);
        }
        this.emit("acquire", client);
        client.release = this._releaseOnce(client, idleListener);
        client.removeListener("error", idleListener);
        if (!pendingItem.timedOut) {
          if (isNew && this.options.verify) {
            this.options.verify(client, (err) => {
              if (err) {
                client.release(err);
                return pendingItem.callback(err, void 0, NOOP);
              }
              pendingItem.callback(void 0, client, client.release);
            });
          } else {
            pendingItem.callback(void 0, client, client.release);
          }
        } else {
          if (isNew && this.options.verify) {
            this.options.verify(client, client.release);
          } else {
            client.release();
          }
        }
      }
      // returns a function that wraps _release and throws if called more than once
      _releaseOnce(client, idleListener) {
        let released = false;
        return (err) => {
          if (released) {
            throwOnDoubleRelease();
          }
          released = true;
          this._release(client, idleListener, err);
        };
      }
      // release a client back to the poll, include an error
      // to remove it from the pool
      _release(client, idleListener, err) {
        client.on("error", idleListener);
        client._poolUseCount = (client._poolUseCount || 0) + 1;
        this.emit("release", err, client);
        if (err || this.ending || !client._queryable || client._ending || client._poolUseCount >= this.options.maxUses) {
          if (client._poolUseCount >= this.options.maxUses) {
            this.log("remove expended client");
          }
          return this._remove(client, this._pulseQueue.bind(this));
        }
        const isExpired = this._expired.has(client);
        if (isExpired) {
          this.log("remove expired client");
          this._expired.delete(client);
          return this._remove(client, this._pulseQueue.bind(this));
        }
        let tid;
        if (this.options.idleTimeoutMillis && this._isAboveMin()) {
          tid = setTimeout(() => {
            if (this._isAboveMin()) {
              this.log("remove idle client");
              this._remove(client, this._pulseQueue.bind(this));
            }
          }, this.options.idleTimeoutMillis);
          if (this.options.allowExitOnIdle) {
            tid.unref();
          }
        }
        if (this.options.allowExitOnIdle) {
          client.unref();
        }
        this._idle.push(new IdleItem(client, idleListener, tid));
        this._pulseQueue();
      }
      query(text, values, cb) {
        if (typeof text === "function") {
          const response2 = promisify(this.Promise, text);
          setImmediate(function() {
            return response2.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
          });
          return response2.result;
        }
        if (typeof values === "function") {
          cb = values;
          values = void 0;
        }
        const response = promisify(this.Promise, cb);
        cb = response.callback;
        this.connect((err, client) => {
          if (err) {
            return cb(err);
          }
          let clientReleased = false;
          const onError = /* @__PURE__ */ __name((err2) => {
            if (clientReleased) {
              return;
            }
            clientReleased = true;
            client.release(err2);
            cb(err2);
          }, "onError");
          client.once("error", onError);
          this.log("dispatching query");
          try {
            client.query(text, values, (err2, res) => {
              this.log("query dispatched");
              client.removeListener("error", onError);
              if (clientReleased) {
                return;
              }
              clientReleased = true;
              client.release(err2);
              if (err2) {
                return cb(err2);
              }
              return cb(void 0, res);
            });
          } catch (err2) {
            client.release(err2);
            return cb(err2);
          }
        });
        return response.result;
      }
      end(cb) {
        this.log("ending");
        if (this.ending) {
          const err = new Error("Called end on pool more than once");
          return cb ? cb(err) : this.Promise.reject(err);
        }
        this.ending = true;
        const promised = promisify(this.Promise, cb);
        this._endCallback = promised.callback;
        this._pulseQueue();
        return promised.result;
      }
      get waitingCount() {
        return this._pendingQueue.length;
      }
      get idleCount() {
        return this._idle.length;
      }
      get expiredCount() {
        return this._clients.reduce((acc, client) => acc + (this._expired.has(client) ? 1 : 0), 0);
      }
      get totalCount() {
        return this._clients.length;
      }
    };
    module.exports = Pool;
  }
});

// node_modules/pg/lib/native/query.js
var require_query2 = __commonJS({
  "node_modules/pg/lib/native/query.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var EventEmitter = require_events().EventEmitter;
    var util = require_util();
    var utils = require_utils();
    var NativeQuery = module.exports = function(config, values, callback) {
      EventEmitter.call(this);
      config = utils.normalizeQueryConfig(config, values, callback);
      this.text = config.text;
      this.values = config.values;
      this.name = config.name;
      this.queryMode = config.queryMode;
      this.callback = config.callback;
      this.state = "new";
      this._arrayMode = config.rowMode === "array";
      this._emitRowEvents = false;
      this.on(
        "newListener",
        function(event) {
          if (event === "row") this._emitRowEvents = true;
        }.bind(this)
      );
    };
    util.inherits(NativeQuery, EventEmitter);
    var errorFieldMap = {
      sqlState: "code",
      statementPosition: "position",
      messagePrimary: "message",
      messageDetail: "detail",
      messageHint: "hint",
      context: "where",
      schemaName: "schema",
      tableName: "table",
      columnName: "column",
      dataTypeName: "dataType",
      constraintName: "constraint",
      sourceFile: "file",
      sourceLine: "line",
      sourceFunction: "routine"
    };
    NativeQuery.prototype.handleError = function(err) {
      const fields = this.native && this.native.pq.resultErrorFields();
      if (fields) {
        for (const key in fields) {
          const normalizedFieldName = errorFieldMap[key] || key;
          err[normalizedFieldName] = fields[key];
        }
      }
      if (this.callback) {
        this.callback(err);
      } else {
        this.emit("error", err);
      }
      this.state = "error";
    };
    NativeQuery.prototype.then = function(onSuccess, onFailure) {
      return this._getPromise().then(onSuccess, onFailure);
    };
    NativeQuery.prototype.catch = function(callback) {
      return this._getPromise().catch(callback);
    };
    NativeQuery.prototype._getPromise = function() {
      if (this._promise) return this._promise;
      this._promise = new Promise(
        function(resolve, reject) {
          this._once("end", resolve);
          this._once("error", reject);
        }.bind(this)
      );
      return this._promise;
    };
    NativeQuery.prototype.submit = function(client) {
      this.state = "running";
      const self2 = this;
      this.native = client.native;
      client.native.arrayMode = this._arrayMode;
      let after = /* @__PURE__ */ __name(function(err, rows, results) {
        client.native.arrayMode = false;
        setImmediate(function() {
          self2.emit("_done");
        });
        if (err) {
          return self2.handleError(err);
        }
        if (self2._emitRowEvents) {
          if (results.length > 1) {
            rows.forEach((rowOfRows, i) => {
              rowOfRows.forEach((row) => {
                self2.emit("row", row, results[i]);
              });
            });
          } else {
            rows.forEach(function(row) {
              self2.emit("row", row, results);
            });
          }
        }
        self2.state = "end";
        self2.emit("end", results);
        if (self2.callback) {
          self2.callback(null, results);
        }
      }, "after");
      if (process.domain) {
        after = process.domain.bind(after);
      }
      if (this.name) {
        if (this.name.length > 63) {
          console.error("Warning! Postgres only supports 63 characters for query names.");
          console.error("You supplied %s (%s)", this.name, this.name.length);
          console.error("This can cause conflicts and silent errors executing queries");
        }
        const values = (this.values || []).map(utils.prepareValue);
        if (client.namedQueries[this.name] !== void 0) {
          if (this.text && client.namedQueries[this.name] !== this.text) {
            const err = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
            return after(err);
          }
          return client.native.execute(this.name, values, after);
        }
        return client.native.prepare(this.name, this.text, values.length, function(err) {
          if (err) return after(err);
          client.namedQueries[self2.name] = self2.text;
          return self2.native.execute(self2.name, values, after);
        });
      } else if (this.values) {
        if (!Array.isArray(this.values)) {
          const err = new Error("Query values must be an array");
          return after(err);
        }
        const vals = this.values.map(utils.prepareValue);
        client.native.query(this.text, vals, after);
      } else if (this.queryMode === "extended") {
        client.native.query(this.text, [], after);
      } else {
        client.native.query(this.text, after);
      }
    };
  }
});

// node_modules/pg/lib/native/client.js
var require_client2 = __commonJS({
  "node_modules/pg/lib/native/client.js"(exports, module) {
    init_modules_watch_stub();
    var nodeUtils = require_util();
    var Native;
    try {
      Native = __require("pg-native");
    } catch (e) {
      throw e;
    }
    var TypeOverrides = require_type_overrides();
    var EventEmitter = require_events().EventEmitter;
    var util = require_util();
    var ConnectionParameters = require_connection_parameters();
    var NativeQuery = require_query2();
    var queryQueueLengthDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Calling client.query() when the client is already executing a query is deprecated and will be removed in pg@9.0. Use async/await or an external async flow control mechanism instead."
    );
    var Client = module.exports = function(config) {
      EventEmitter.call(this);
      config = config || {};
      this._Promise = config.Promise || global.Promise;
      this._types = new TypeOverrides(config.types);
      this.native = new Native({
        types: this._types
      });
      this._queryQueue = [];
      this._ending = false;
      this._connecting = false;
      this._connected = false;
      this._queryable = true;
      this.pipeline = Boolean(config.pipeline);
      this._pipelineInFlight = false;
      const cp = this.connectionParameters = new ConnectionParameters(config);
      if (config.nativeConnectionString) cp.nativeConnectionString = config.nativeConnectionString;
      this.user = cp.user;
      Object.defineProperty(this, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: cp.password
      });
      this.database = cp.database;
      this.host = cp.host;
      this.port = cp.port;
      this.namedQueries = {};
    };
    Client.Query = NativeQuery;
    util.inherits(Client, EventEmitter);
    Client.prototype._errorAllQueries = function(err) {
      const enqueueError = /* @__PURE__ */ __name((query) => {
        process.nextTick(() => {
          query.native = this.native;
          query.handleError(err);
        });
      }, "enqueueError");
      if (this._hasActiveQuery()) {
        enqueueError(this._activeQuery);
        this._activeQuery = null;
      }
      this._queryQueue.forEach(enqueueError);
      this._queryQueue.length = 0;
    };
    Client.prototype._connect = function(cb) {
      const self2 = this;
      if (this._connecting) {
        process.nextTick(() => cb(new Error("Client has already been connected. You cannot reuse a client.")));
        return;
      }
      this._connecting = true;
      this.connectionParameters.getLibpqConnectionString(function(err, conString) {
        if (self2.connectionParameters.nativeConnectionString) conString = self2.connectionParameters.nativeConnectionString;
        if (err) return cb(err);
        self2.native.connect(conString, function(err2) {
          if (err2) {
            self2.native.end();
            return cb(err2);
          }
          self2._connected = true;
          self2.native.on("error", function(err3) {
            self2._queryable = false;
            self2._errorAllQueries(err3);
            self2.emit("error", err3);
          });
          self2.native.on("notification", function(msg) {
            self2.emit("notification", {
              channel: msg.relname,
              payload: msg.extra
            });
          });
          self2.emit("connect");
          self2._pulseQueryQueue(true);
          cb(null, this);
        });
      });
    };
    Client.prototype.connect = function(callback) {
      if (callback) {
        this._connect(callback);
        return;
      }
      return new this._Promise((resolve, reject) => {
        this._connect((error) => {
          if (error) {
            reject(error);
          } else {
            resolve(this);
          }
        });
      });
    };
    Client.prototype.query = function(config, values, callback) {
      let query;
      let result;
      let readTimeout;
      let readTimeoutTimer;
      let queryCallback;
      if (config === null || config === void 0) {
        throw new TypeError("Client was passed a null or undefined query");
      } else if (typeof config.submit === "function") {
        readTimeout = config.query_timeout || this.connectionParameters.query_timeout;
        result = query = config;
        if (typeof values === "function") {
          config.callback = values;
        }
      } else {
        readTimeout = config.query_timeout || this.connectionParameters.query_timeout;
        query = new NativeQuery(config, values, callback);
        if (!query.callback) {
          let resolveOut, rejectOut;
          result = new this._Promise((resolve, reject) => {
            resolveOut = resolve;
            rejectOut = reject;
          }).catch((err) => {
            Error.captureStackTrace(err);
            throw err;
          });
          query.callback = (err, res) => err ? rejectOut(err) : resolveOut(res);
        }
      }
      if (readTimeout) {
        queryCallback = query.callback || (() => {
        });
        readTimeoutTimer = setTimeout(() => {
          const error = new Error("Query read timeout");
          process.nextTick(() => {
            query.handleError(error, this.connection);
          });
          queryCallback(error);
          query.callback = () => {
          };
          const index = this._queryQueue.indexOf(query);
          if (index > -1) {
            this._queryQueue.splice(index, 1);
          }
          this._pulseQueryQueue();
        }, readTimeout);
        query.callback = (err, res) => {
          clearTimeout(readTimeoutTimer);
          queryCallback(err, res);
        };
      }
      if (!this._queryable) {
        query.native = this.native;
        process.nextTick(() => {
          query.handleError(new Error("Client has encountered a connection error and is not queryable"));
        });
        return result;
      }
      if (this._ending) {
        query.native = this.native;
        process.nextTick(() => {
          query.handleError(new Error("Client was closed and is not queryable"));
        });
        return result;
      }
      if (this._queryQueue.length > 0 && !this.pipeline) {
        queryQueueLengthDeprecationNotice();
      }
      this._queryQueue.push(query);
      this._pulseQueryQueue();
      return result;
    };
    Client.prototype.end = function(cb) {
      const self2 = this;
      this._ending = true;
      if (this._connecting && !this._connected) {
        this.once("connect", () => {
          this.end(() => {
          });
        });
      }
      let result;
      if (!cb) {
        result = new this._Promise(function(resolve, reject) {
          cb = /* @__PURE__ */ __name((err) => err ? reject(err) : resolve(), "cb");
        });
      }
      const doEnd = /* @__PURE__ */ __name(function() {
        self2.native.end(function() {
          self2._connected = false;
          self2._errorAllQueries(new Error("Connection terminated"));
          process.nextTick(() => {
            self2.emit("end");
            if (cb) cb();
          });
        });
      }, "doEnd");
      if (this.pipeline && (this._pipelineInFlight || this._queryQueue.length > 0)) {
        this.once("drain", doEnd);
      } else {
        doEnd();
      }
      return result;
    };
    Client.prototype._hasActiveQuery = function() {
      return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
    };
    Client.prototype._pulseQueryQueue = function(initialConnection) {
      if (!this._connected) {
        return;
      }
      if (this.pipeline && !initialConnection) {
        return this._pulsePipelinedQueryQueue();
      }
      if (this._hasActiveQuery()) {
        return;
      }
      const query = this._queryQueue.shift();
      if (!query) {
        if (!initialConnection) {
          this.emit("drain");
        }
        return;
      }
      this._activeQuery = query;
      query.submit(this);
      const self2 = this;
      query.once("_done", function() {
        self2._pulseQueryQueue();
      });
    };
    Client.prototype._pulsePipelinedQueryQueue = function() {
      if (!this._connected || this._pipelineInFlight) {
        return;
      }
      if (this._queryQueue.length === 0) {
        if (this.hasExecuted) {
          this.emit("drain");
        }
        return;
      }
      this._pipelineInFlight = true;
      const self2 = this;
      const queries = [];
      const nativeQueries = [];
      const utils = require_utils();
      while (this._queryQueue.length > 0) {
        const query = this._queryQueue.shift();
        this.hasExecuted = true;
        nativeQueries.push(query);
        const values = query.values ? query.values.map(utils.prepareValue) : null;
        const pipelineEntry = { text: query.text, name: query.name, arrayMode: query._arrayMode };
        if (values) {
          pipelineEntry.values = values;
        }
        if (query.name && this.namedQueries[query.name]) {
          pipelineEntry._alreadyPrepared = true;
        }
        queries.push(pipelineEntry);
      }
      this.native.pipeline(queries, function(err, results) {
        self2._pipelineInFlight = false;
        if (err) {
          self2._connected = false;
          self2._queryable = false;
          for (let i = 0; i < nativeQueries.length; i++) {
            const q = nativeQueries[i];
            q.native = self2.native;
            q.handleError(err);
          }
          self2._errorAllQueries(err);
          self2.emit("error", err);
          self2.emit("end");
          return;
        }
        for (let i = 0; i < nativeQueries.length; i++) {
          const q = nativeQueries[i];
          const r = results[i];
          q.native = self2.native;
          if (r.err) {
            q.handleError(r.err);
          } else {
            if (q.name) {
              self2.namedQueries[q.name] = q.text;
            }
            q.state = "end";
            q.emit("end", r.result);
            if (q.callback) {
              q.callback(null, r.result);
            }
          }
          setImmediate(function() {
            q.emit("_done");
          });
        }
        self2._pulsePipelinedQueryQueue();
      });
    };
    Client.prototype.cancel = function(query) {
      if (this._activeQuery === query) {
        this.native.cancel(function() {
        });
      } else if (this._queryQueue.indexOf(query) !== -1) {
        this._queryQueue.splice(this._queryQueue.indexOf(query), 1);
      }
    };
    Client.prototype.ref = function() {
    };
    Client.prototype.unref = function() {
    };
    Client.prototype.setTypeParser = function(oid, format, parseFn) {
      return this._types.setTypeParser(oid, format, parseFn);
    };
    Client.prototype.getTypeParser = function(oid, format) {
      return this._types.getTypeParser(oid, format);
    };
    Client.prototype.isConnected = function() {
      return this._connected;
    };
    Client.prototype.getTransactionStatus = function() {
      return this.native.getTransactionStatus();
    };
  }
});

// node_modules/pg/lib/native/index.js
var require_native = __commonJS({
  "node_modules/pg/lib/native/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    module.exports = require_client2();
  }
});

// node_modules/pg/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/pg/lib/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var Client = require_client();
    var defaults = require_defaults();
    var Connection = require_connection();
    var Result = require_result();
    var utils = require_utils();
    var Pool = require_pg_pool();
    var TypeOverrides = require_type_overrides();
    var { DatabaseError } = require_dist4();
    var { escapeIdentifier, escapeLiteral } = require_utils();
    var poolFactory = /* @__PURE__ */ __name((Client2) => {
      return class BoundPool extends Pool {
        static {
          __name(this, "BoundPool");
        }
        constructor(options) {
          super(options, Client2);
        }
      };
    }, "poolFactory");
    var PG = /* @__PURE__ */ __name(function(clientConstructor2) {
      this.defaults = defaults;
      this.Client = clientConstructor2;
      this.Query = this.Client.Query;
      this.Pool = poolFactory(this.Client);
      this._pools = [];
      this.Connection = Connection;
      this.types = require_pg_types();
      this.DatabaseError = DatabaseError;
      this.TypeOverrides = TypeOverrides;
      this.escapeIdentifier = escapeIdentifier;
      this.escapeLiteral = escapeLiteral;
      this.Result = Result;
      this.utils = utils;
    }, "PG");
    var clientConstructor = Client;
    var forceNative = false;
    try {
      forceNative = !!process.env.NODE_PG_FORCE_NATIVE;
    } catch {
    }
    if (forceNative) {
      clientConstructor = require_native();
    }
    module.exports = new PG(clientConstructor);
    Object.defineProperty(module.exports, "native", {
      configurable: true,
      enumerable: false,
      get() {
        let native = null;
        try {
          native = new PG(require_native());
        } catch (err) {
          if (err.code !== "MODULE_NOT_FOUND") {
            throw err;
          }
        }
        Object.defineProperty(module.exports, "native", {
          value: native
        });
        return native;
      }
    });
  }
});

// node_modules/postgres-array/index.js
var require_postgres_array2 = __commonJS({
  "node_modules/postgres-array/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    var BACKSLASH = "\\";
    var DQUOT = '"';
    var LBRACE = "{";
    var RBRACE = "}";
    var LBRACKET = "[";
    var EQUALS = "=";
    var COMMA = ",";
    var NULL_STRING = "NULL";
    function makeParseArrayWithTransform(transform) {
      const haveTransform = transform != null;
      return /* @__PURE__ */ __name(function parseArray2(str) {
        const rbraceIndex = str.length - 1;
        if (rbraceIndex === 1) {
          return [];
        }
        if (str[rbraceIndex] !== RBRACE) {
          throw new Error("Invalid array text - must end with }");
        }
        let position = 0;
        if (str[position] === LBRACKET) {
          position = str.indexOf(EQUALS) + 1;
        }
        if (str[position++] !== LBRACE) {
          throw new Error("Invalid array text - must start with {");
        }
        const output = [];
        let current = output;
        const stack = [];
        let currentStringStart = position;
        let currentString = "";
        let expectValue = true;
        for (; position < rbraceIndex; ++position) {
          let char = str[position];
          if (char === DQUOT) {
            currentStringStart = ++position;
            let dquot = str.indexOf(DQUOT, currentStringStart);
            let backSlash = str.indexOf(BACKSLASH, currentStringStart);
            while (backSlash !== -1 && backSlash < dquot) {
              position = backSlash;
              const part2 = str.slice(currentStringStart, position);
              currentString += part2;
              currentStringStart = ++position;
              if (dquot === position++) {
                dquot = str.indexOf(DQUOT, position);
              }
              backSlash = str.indexOf(BACKSLASH, position);
            }
            position = dquot;
            const part = str.slice(currentStringStart, position);
            currentString += part;
            current.push(haveTransform ? transform(currentString) : currentString);
            currentString = "";
            expectValue = false;
          } else if (char === LBRACE) {
            const newArray = [];
            current.push(newArray);
            stack.push(current);
            current = newArray;
            currentStringStart = position + 1;
            expectValue = true;
          } else if (char === COMMA) {
            expectValue = true;
          } else if (char === RBRACE) {
            expectValue = false;
            const arr = stack.pop();
            if (arr === void 0) {
              throw new Error("Invalid array text - too many '}'");
            }
            current = arr;
          } else if (expectValue) {
            currentStringStart = position;
            while ((char = str[position]) !== COMMA && char !== RBRACE && position < rbraceIndex) {
              ++position;
            }
            const part = str.slice(currentStringStart, position--);
            current.push(
              part === NULL_STRING ? null : haveTransform ? transform(part) : part
            );
            expectValue = false;
          } else {
            throw new Error("Was expecting delimeter");
          }
        }
        return output;
      }, "parseArray");
    }
    __name(makeParseArrayWithTransform, "makeParseArrayWithTransform");
    var parseArray = makeParseArrayWithTransform();
    exports.parse = (source, transform) => transform != null ? makeParseArrayWithTransform(transform)(source) : parseArray(source);
  }
});

// node_modules/@prisma/adapter-pg/dist/index.js
var require_dist6 = __commonJS({
  "node_modules/@prisma/adapter-pg/dist/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    var __create2 = Object.create;
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __getProtoOf2 = Object.getPrototypeOf;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export2 = /* @__PURE__ */ __name((target, all) => {
      for (var name2 in all)
        __defProp2(target, name2, { get: all[name2], enumerable: true });
    }, "__export");
    var __copyProps2 = /* @__PURE__ */ __name((to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: /* @__PURE__ */ __name(() => from[key], "get"), enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    }, "__copyProps");
    var __toESM2 = /* @__PURE__ */ __name((mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(
      // If the importer is in node compatibility mode or this is not an ESM
      // file that has been converted to a CommonJS file using a Babel-
      // compatible transform (i.e. "__esModule" has not been set), then set
      // "default" to the CommonJS "module.exports" for node compatibility.
      isNodeMode || !mod || !mod.__esModule ? __defProp2(target, "default", { value: mod, enumerable: true }) : target,
      mod
    )), "__toESM");
    var __toCommonJS = /* @__PURE__ */ __name((mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod), "__toCommonJS");
    var index_exports = {};
    __export2(index_exports, {
      PrismaPg: /* @__PURE__ */ __name(() => PrismaPgAdapterFactory, "PrismaPg")
    });
    module.exports = __toCommonJS(index_exports);
    var import_driver_adapter_utils2 = require_dist3();
    var import_pg2 = __toESM2(require_lib2());
    var name = "@prisma/adapter-pg";
    var FIRST_NORMAL_OBJECT_ID = 16384;
    var import_driver_adapter_utils = require_dist3();
    var import_pg = __toESM2(require_lib2());
    var import_postgres_array = require_postgres_array2();
    var { types } = import_pg.default;
    var { builtins: ScalarColumnType, getTypeParser } = types;
    var AdditionalScalarColumnType = {
      NAME: 19
    };
    var ArrayColumnType = {
      BIT_ARRAY: 1561,
      BOOL_ARRAY: 1e3,
      BYTEA_ARRAY: 1001,
      BPCHAR_ARRAY: 1014,
      CHAR_ARRAY: 1002,
      CIDR_ARRAY: 651,
      DATE_ARRAY: 1182,
      FLOAT4_ARRAY: 1021,
      FLOAT8_ARRAY: 1022,
      INET_ARRAY: 1041,
      INT2_ARRAY: 1005,
      INT4_ARRAY: 1007,
      INT8_ARRAY: 1016,
      JSONB_ARRAY: 3807,
      JSON_ARRAY: 199,
      MONEY_ARRAY: 791,
      NUMERIC_ARRAY: 1231,
      OID_ARRAY: 1028,
      TEXT_ARRAY: 1009,
      TIMESTAMP_ARRAY: 1115,
      TIMESTAMPTZ_ARRAY: 1185,
      TIME_ARRAY: 1183,
      UUID_ARRAY: 2951,
      VARBIT_ARRAY: 1563,
      VARCHAR_ARRAY: 1015,
      XML_ARRAY: 143
    };
    var UnsupportedNativeDataType = class _UnsupportedNativeDataType extends Error {
      static {
        __name(this, "_UnsupportedNativeDataType");
      }
      // map of type codes to type names
      static typeNames = {
        16: "bool",
        17: "bytea",
        18: "char",
        19: "name",
        20: "int8",
        21: "int2",
        22: "int2vector",
        23: "int4",
        24: "regproc",
        25: "text",
        26: "oid",
        27: "tid",
        28: "xid",
        29: "cid",
        30: "oidvector",
        32: "pg_ddl_command",
        71: "pg_type",
        75: "pg_attribute",
        81: "pg_proc",
        83: "pg_class",
        114: "json",
        142: "xml",
        194: "pg_node_tree",
        269: "table_am_handler",
        325: "index_am_handler",
        600: "point",
        601: "lseg",
        602: "path",
        603: "box",
        604: "polygon",
        628: "line",
        650: "cidr",
        700: "float4",
        701: "float8",
        705: "unknown",
        718: "circle",
        774: "macaddr8",
        790: "money",
        829: "macaddr",
        869: "inet",
        1033: "aclitem",
        1042: "bpchar",
        1043: "varchar",
        1082: "date",
        1083: "time",
        1114: "timestamp",
        1184: "timestamptz",
        1186: "interval",
        1266: "timetz",
        1560: "bit",
        1562: "varbit",
        1700: "numeric",
        1790: "refcursor",
        2202: "regprocedure",
        2203: "regoper",
        2204: "regoperator",
        2205: "regclass",
        2206: "regtype",
        2249: "record",
        2275: "cstring",
        2276: "any",
        2277: "anyarray",
        2278: "void",
        2279: "trigger",
        2280: "language_handler",
        2281: "internal",
        2283: "anyelement",
        2287: "_record",
        2776: "anynonarray",
        2950: "uuid",
        2970: "txid_snapshot",
        3115: "fdw_handler",
        3220: "pg_lsn",
        3310: "tsm_handler",
        3361: "pg_ndistinct",
        3402: "pg_dependencies",
        3500: "anyenum",
        3614: "tsvector",
        3615: "tsquery",
        3642: "gtsvector",
        3734: "regconfig",
        3769: "regdictionary",
        3802: "jsonb",
        3831: "anyrange",
        3838: "event_trigger",
        3904: "int4range",
        3906: "numrange",
        3908: "tsrange",
        3910: "tstzrange",
        3912: "daterange",
        3926: "int8range",
        4072: "jsonpath",
        4089: "regnamespace",
        4096: "regrole",
        4191: "regcollation",
        4451: "int4multirange",
        4532: "nummultirange",
        4533: "tsmultirange",
        4534: "tstzmultirange",
        4535: "datemultirange",
        4536: "int8multirange",
        4537: "anymultirange",
        4538: "anycompatiblemultirange",
        4600: "pg_brin_bloom_summary",
        4601: "pg_brin_minmax_multi_summary",
        5017: "pg_mcv_list",
        5038: "pg_snapshot",
        5069: "xid8",
        5077: "anycompatible",
        5078: "anycompatiblearray",
        5079: "anycompatiblenonarray",
        5080: "anycompatiblerange"
      };
      type;
      constructor(code) {
        super();
        this.type = _UnsupportedNativeDataType.typeNames[code] || "Unknown";
        this.message = `Unsupported column type ${this.type}`;
      }
    };
    function fieldToColumnType(fieldTypeId) {
      switch (fieldTypeId) {
        case ScalarColumnType.INT2:
        case ScalarColumnType.INT4:
          return import_driver_adapter_utils.ColumnTypeEnum.Int32;
        case ScalarColumnType.INT8:
          return import_driver_adapter_utils.ColumnTypeEnum.Int64;
        case ScalarColumnType.FLOAT4:
          return import_driver_adapter_utils.ColumnTypeEnum.Float;
        case ScalarColumnType.FLOAT8:
          return import_driver_adapter_utils.ColumnTypeEnum.Double;
        case ScalarColumnType.BOOL:
          return import_driver_adapter_utils.ColumnTypeEnum.Boolean;
        case ScalarColumnType.DATE:
          return import_driver_adapter_utils.ColumnTypeEnum.Date;
        case ScalarColumnType.TIME:
        case ScalarColumnType.TIMETZ:
          return import_driver_adapter_utils.ColumnTypeEnum.Time;
        case ScalarColumnType.TIMESTAMP:
        case ScalarColumnType.TIMESTAMPTZ:
          return import_driver_adapter_utils.ColumnTypeEnum.DateTime;
        case ScalarColumnType.NUMERIC:
        case ScalarColumnType.MONEY:
          return import_driver_adapter_utils.ColumnTypeEnum.Numeric;
        case ScalarColumnType.JSON:
        case ScalarColumnType.JSONB:
          return import_driver_adapter_utils.ColumnTypeEnum.Json;
        case ScalarColumnType.UUID:
          return import_driver_adapter_utils.ColumnTypeEnum.Uuid;
        case ScalarColumnType.OID:
          return import_driver_adapter_utils.ColumnTypeEnum.Int64;
        case ScalarColumnType.BPCHAR:
        case ScalarColumnType.TEXT:
        case ScalarColumnType.VARCHAR:
        case ScalarColumnType.BIT:
        case ScalarColumnType.VARBIT:
        case ScalarColumnType.INET:
        case ScalarColumnType.CIDR:
        case ScalarColumnType.XML:
        case AdditionalScalarColumnType.NAME:
          return import_driver_adapter_utils.ColumnTypeEnum.Text;
        case ScalarColumnType.BYTEA:
          return import_driver_adapter_utils.ColumnTypeEnum.Bytes;
        case ArrayColumnType.INT2_ARRAY:
        case ArrayColumnType.INT4_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.Int32Array;
        case ArrayColumnType.FLOAT4_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.FloatArray;
        case ArrayColumnType.FLOAT8_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.DoubleArray;
        case ArrayColumnType.NUMERIC_ARRAY:
        case ArrayColumnType.MONEY_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.NumericArray;
        case ArrayColumnType.BOOL_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.BooleanArray;
        case ArrayColumnType.CHAR_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.CharacterArray;
        case ArrayColumnType.BPCHAR_ARRAY:
        case ArrayColumnType.TEXT_ARRAY:
        case ArrayColumnType.VARCHAR_ARRAY:
        case ArrayColumnType.VARBIT_ARRAY:
        case ArrayColumnType.BIT_ARRAY:
        case ArrayColumnType.INET_ARRAY:
        case ArrayColumnType.CIDR_ARRAY:
        case ArrayColumnType.XML_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.TextArray;
        case ArrayColumnType.DATE_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.DateArray;
        case ArrayColumnType.TIME_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.TimeArray;
        case ArrayColumnType.TIMESTAMP_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.DateTimeArray;
        case ArrayColumnType.TIMESTAMPTZ_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.DateTimeArray;
        case ArrayColumnType.JSON_ARRAY:
        case ArrayColumnType.JSONB_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.JsonArray;
        case ArrayColumnType.BYTEA_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.BytesArray;
        case ArrayColumnType.UUID_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.UuidArray;
        case ArrayColumnType.INT8_ARRAY:
        case ArrayColumnType.OID_ARRAY:
          return import_driver_adapter_utils.ColumnTypeEnum.Int64Array;
        default:
          if (fieldTypeId >= FIRST_NORMAL_OBJECT_ID) {
            return import_driver_adapter_utils.ColumnTypeEnum.Text;
          }
          throw new UnsupportedNativeDataType(fieldTypeId);
      }
    }
    __name(fieldToColumnType, "fieldToColumnType");
    function normalize_array(element_normalizer) {
      return (str) => (0, import_postgres_array.parse)(str, element_normalizer);
    }
    __name(normalize_array, "normalize_array");
    function normalize_numeric(numeric) {
      return numeric;
    }
    __name(normalize_numeric, "normalize_numeric");
    function normalize_date(date) {
      return date;
    }
    __name(normalize_date, "normalize_date");
    function normalize_timestamp(time) {
      return `${time.replace(" ", "T")}+00:00`;
    }
    __name(normalize_timestamp, "normalize_timestamp");
    function normalize_timestamptz(time) {
      return time.replace(" ", "T").replace(/[+-]\d{2}(:\d{2})?$/, "+00:00");
    }
    __name(normalize_timestamptz, "normalize_timestamptz");
    function normalize_time(time) {
      return time;
    }
    __name(normalize_time, "normalize_time");
    function normalize_timez(time) {
      return time.replace(/[+-]\d{2}(:\d{2})?$/, "");
    }
    __name(normalize_timez, "normalize_timez");
    function normalize_money(money) {
      return money.slice(1);
    }
    __name(normalize_money, "normalize_money");
    function normalize_xml(xml) {
      return xml;
    }
    __name(normalize_xml, "normalize_xml");
    function toJson(json2) {
      return json2;
    }
    __name(toJson, "toJson");
    var parsePgBytes = getTypeParser(ScalarColumnType.BYTEA);
    var normalizeByteaArray = getTypeParser(ArrayColumnType.BYTEA_ARRAY);
    function convertBytes(serializedBytes) {
      return parsePgBytes(serializedBytes);
    }
    __name(convertBytes, "convertBytes");
    function normalizeBit(bit) {
      return bit;
    }
    __name(normalizeBit, "normalizeBit");
    var customParsers = {
      [ScalarColumnType.NUMERIC]: normalize_numeric,
      [ArrayColumnType.NUMERIC_ARRAY]: normalize_array(normalize_numeric),
      [ScalarColumnType.TIME]: normalize_time,
      [ArrayColumnType.TIME_ARRAY]: normalize_array(normalize_time),
      [ScalarColumnType.TIMETZ]: normalize_timez,
      [ScalarColumnType.DATE]: normalize_date,
      [ArrayColumnType.DATE_ARRAY]: normalize_array(normalize_date),
      [ScalarColumnType.TIMESTAMP]: normalize_timestamp,
      [ArrayColumnType.TIMESTAMP_ARRAY]: normalize_array(normalize_timestamp),
      [ScalarColumnType.TIMESTAMPTZ]: normalize_timestamptz,
      [ArrayColumnType.TIMESTAMPTZ_ARRAY]: normalize_array(normalize_timestamptz),
      [ScalarColumnType.MONEY]: normalize_money,
      [ArrayColumnType.MONEY_ARRAY]: normalize_array(normalize_money),
      [ScalarColumnType.JSON]: toJson,
      [ArrayColumnType.JSON_ARRAY]: normalize_array(toJson),
      [ScalarColumnType.JSONB]: toJson,
      [ArrayColumnType.JSONB_ARRAY]: normalize_array(toJson),
      [ScalarColumnType.BYTEA]: convertBytes,
      [ArrayColumnType.BYTEA_ARRAY]: normalizeByteaArray,
      [ArrayColumnType.BIT_ARRAY]: normalize_array(normalizeBit),
      [ArrayColumnType.VARBIT_ARRAY]: normalize_array(normalizeBit),
      [ArrayColumnType.XML_ARRAY]: normalize_array(normalize_xml)
    };
    function mapArg(arg, argType) {
      if (arg === null) {
        return null;
      }
      if (Array.isArray(arg) && argType.arity === "list") {
        return arg.map((value) => mapArg(value, argType));
      }
      if (typeof arg === "string" && argType.scalarType === "datetime") {
        arg = new Date(arg);
      }
      if (arg instanceof Date) {
        switch (argType.dbType) {
          case "TIME":
          case "TIMETZ":
            return formatTime(arg);
          case "DATE":
            return formatDate(arg);
          default:
            return formatDateTime(arg);
        }
      }
      if (typeof arg === "string" && argType.scalarType === "bytes") {
        return Buffer.from(arg, "base64");
      }
      if (ArrayBuffer.isView(arg)) {
        return new Uint8Array(arg.buffer, arg.byteOffset, arg.byteLength);
      }
      return arg;
    }
    __name(mapArg, "mapArg");
    function formatDateTime(date) {
      const pad = /* @__PURE__ */ __name((n, z = 2) => String(n).padStart(z, "0"), "pad");
      const ms = date.getUTCMilliseconds();
      return pad(date.getUTCFullYear(), 4) + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate()) + " " + pad(date.getUTCHours()) + ":" + pad(date.getUTCMinutes()) + ":" + pad(date.getUTCSeconds()) + (ms ? "." + String(ms).padStart(3, "0") : "");
    }
    __name(formatDateTime, "formatDateTime");
    function formatDate(date) {
      const pad = /* @__PURE__ */ __name((n, z = 2) => String(n).padStart(z, "0"), "pad");
      return pad(date.getUTCFullYear(), 4) + "-" + pad(date.getUTCMonth() + 1) + "-" + pad(date.getUTCDate());
    }
    __name(formatDate, "formatDate");
    function formatTime(date) {
      const pad = /* @__PURE__ */ __name((n, z = 2) => String(n).padStart(z, "0"), "pad");
      const ms = date.getUTCMilliseconds();
      return pad(date.getUTCHours()) + ":" + pad(date.getUTCMinutes()) + ":" + pad(date.getUTCSeconds()) + (ms ? "." + String(ms).padStart(3, "0") : "");
    }
    __name(formatTime, "formatTime");
    var TLS_ERRORS = /* @__PURE__ */ new Set([
      "UNABLE_TO_GET_ISSUER_CERT",
      "UNABLE_TO_GET_CRL",
      "UNABLE_TO_DECRYPT_CERT_SIGNATURE",
      "UNABLE_TO_DECRYPT_CRL_SIGNATURE",
      "UNABLE_TO_DECODE_ISSUER_PUBLIC_KEY",
      "CERT_SIGNATURE_FAILURE",
      "CRL_SIGNATURE_FAILURE",
      "CERT_NOT_YET_VALID",
      "CERT_HAS_EXPIRED",
      "CRL_NOT_YET_VALID",
      "CRL_HAS_EXPIRED",
      "ERROR_IN_CERT_NOT_BEFORE_FIELD",
      "ERROR_IN_CERT_NOT_AFTER_FIELD",
      "ERROR_IN_CRL_LAST_UPDATE_FIELD",
      "ERROR_IN_CRL_NEXT_UPDATE_FIELD",
      "DEPTH_ZERO_SELF_SIGNED_CERT",
      "SELF_SIGNED_CERT_IN_CHAIN",
      "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
      "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
      "CERT_CHAIN_TOO_LONG",
      "CERT_REVOKED",
      "INVALID_CA",
      "INVALID_PURPOSE",
      "CERT_UNTRUSTED",
      "CERT_REJECTED",
      "HOSTNAME_MISMATCH",
      "ERR_TLS_CERT_ALTNAME_FORMAT",
      "ERR_TLS_CERT_ALTNAME_INVALID"
    ]);
    var SOCKET_ERRORS = /* @__PURE__ */ new Set(["ENOTFOUND", "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT"]);
    function convertDriverError(error) {
      if (isSocketError(error)) {
        return mapSocketError(error);
      }
      if (isTlsError(error)) {
        return {
          kind: "TlsConnectionError",
          reason: error.message
        };
      }
      if (isDriverError(error)) {
        return {
          originalCode: error.code,
          originalMessage: error.message,
          ...mapDriverError(error)
        };
      }
      throw error;
    }
    __name(convertDriverError, "convertDriverError");
    function mapDriverError(error) {
      switch (error.code) {
        case "22001":
          return {
            kind: "LengthMismatch",
            column: error.column
          };
        case "22003":
          return {
            kind: "ValueOutOfRange",
            cause: error.message
          };
        case "22P02":
          return {
            kind: "InvalidInputValue",
            message: error.message
          };
        case "23505": {
          const fields = error.detail?.match(/Key \(([^)]+)\)/)?.at(1)?.split(", ");
          let constraint;
          if (error.constraint) {
            constraint = { index: error.constraint };
          } else if (fields !== void 0) {
            constraint = { fields };
          }
          let table = error.table;
          if (table === void 0 && fields !== void 0 && fields.length > 0) {
            const suffix = `_${fields.join("_")}_key`;
            if (error.constraint?.endsWith(suffix)) {
              table = error.constraint.slice(0, -suffix.length);
            }
          }
          return {
            kind: "UniqueConstraintViolation",
            constraint,
            table
          };
        }
        case "23502": {
          const fields = error.detail?.match(/Key \(([^)]+)\)/)?.at(1)?.split(", ");
          return {
            kind: "NullConstraintViolation",
            constraint: fields !== void 0 ? { fields } : void 0
          };
        }
        case "23503": {
          let constraint;
          if (error.column) {
            constraint = { fields: [error.column] };
          } else if (error.constraint) {
            constraint = { index: error.constraint };
          }
          return {
            kind: "ForeignKeyConstraintViolation",
            constraint
          };
        }
        case "23001": {
          let constraint;
          if (error.column) {
            constraint = { fields: [error.column] };
          } else if (error.constraint) {
            constraint = { index: error.constraint };
          }
          return {
            kind: "RestrictViolation",
            constraint
          };
        }
        case "3D000":
          return {
            kind: "DatabaseDoesNotExist",
            db: error.message.split(" ").at(1)?.split('"').at(1)
          };
        case "28000":
          return {
            kind: "DatabaseAccessDenied",
            db: error.message.split(",").find((s) => s.startsWith(" database"))?.split('"').at(1)
          };
        case "28P01":
          return {
            kind: "AuthenticationFailed",
            user: error.message.split(" ").pop()?.split('"').at(1)
          };
        case "40001":
        case "40P01":
          return {
            kind: "TransactionWriteConflict"
          };
        case "42P01":
          return {
            kind: "TableDoesNotExist",
            table: error.message.split(" ").at(1)?.split('"').at(1)
          };
        case "42703": {
          const rawColumn = error.message.match(/^column (.+) does not exist$/)?.at(1);
          return {
            kind: "ColumnNotFound",
            column: rawColumn?.replace(/"((?:""|[^"])*)"/g, (_, id) => id.replaceAll('""', '"'))
          };
        }
        case "42P04":
          return {
            kind: "DatabaseAlreadyExists",
            db: error.message.split(" ").at(1)?.split('"').at(1)
          };
        case "53300":
          return {
            kind: "TooManyConnections",
            cause: error.message
          };
        default:
          return {
            kind: "postgres",
            code: error.code ?? "N/A",
            severity: error.severity ?? "N/A",
            message: error.message,
            detail: error.detail,
            column: error.column,
            hint: error.hint
          };
      }
    }
    __name(mapDriverError, "mapDriverError");
    function isDriverError(error) {
      return typeof error.code === "string" && typeof error.message === "string" && typeof error.severity === "string" && (typeof error.detail === "string" || error.detail === void 0) && (typeof error.column === "string" || error.column === void 0) && (typeof error.hint === "string" || error.hint === void 0);
    }
    __name(isDriverError, "isDriverError");
    function mapSocketError(error) {
      switch (error.code) {
        case "ENOTFOUND":
        case "ECONNREFUSED":
          return {
            kind: "DatabaseNotReachable",
            host: error.address ?? error.hostname,
            port: error.port
          };
        case "ECONNRESET":
          return {
            kind: "ConnectionClosed"
          };
        case "ETIMEDOUT":
          return {
            kind: "SocketTimeout"
          };
      }
    }
    __name(mapSocketError, "mapSocketError");
    function isSocketError(error) {
      return typeof error.code === "string" && typeof error.syscall === "string" && typeof error.errno === "number" && SOCKET_ERRORS.has(error.code);
    }
    __name(isSocketError, "isSocketError");
    function isTlsError(error) {
      if (typeof error.code === "string") {
        return TLS_ERRORS.has(error.code);
      }
      switch (error.message) {
        case "The server does not support SSL connections":
        case "There was an error establishing an SSL connection":
          return true;
      }
      return false;
    }
    __name(isTlsError, "isTlsError");
    var types2 = import_pg2.default.types;
    var debug = (0, import_driver_adapter_utils2.Debug)("prisma:driver-adapter:pg");
    var PgQueryable = class {
      static {
        __name(this, "PgQueryable");
      }
      constructor(client, pgOptions) {
        this.client = client;
        this.pgOptions = pgOptions;
      }
      provider = "postgres";
      adapterName = name;
      /**
       * Execute a query given as SQL, interpolating the given parameters.
       */
      async queryRaw(query) {
        const tag = "[js::query_raw]";
        debug(`${tag} %O`, query);
        const { fields, rows } = await this.performIO(query);
        const columnNames = fields.map((field) => field.name);
        let columnTypes = [];
        try {
          columnTypes = fields.map((field) => fieldToColumnType(field.dataTypeID));
        } catch (e) {
          if (e instanceof UnsupportedNativeDataType) {
            throw new import_driver_adapter_utils2.DriverAdapterError({
              kind: "UnsupportedNativeDataType",
              type: e.type
            });
          }
          throw e;
        }
        const udtParser = this.pgOptions?.userDefinedTypeParser;
        if (udtParser) {
          for (let i = 0; i < fields.length; i++) {
            const field = fields[i];
            if (field.dataTypeID >= FIRST_NORMAL_OBJECT_ID && !Object.hasOwn(customParsers, field.dataTypeID)) {
              for (let j = 0; j < rows.length; j++) {
                rows[j][i] = await udtParser(field.dataTypeID, rows[j][i], this);
              }
            }
          }
        }
        return {
          columnNames,
          columnTypes,
          rows
        };
      }
      /**
       * Execute a query given as SQL, interpolating the given parameters and
       * returning the number of affected rows.
       * Note: Queryable expects a u64, but napi.rs only supports u32.
       */
      async executeRaw(query) {
        const tag = "[js::execute_raw]";
        debug(`${tag} %O`, query);
        return (await this.performIO(query)).rowCount ?? 0;
      }
      /**
       * Run a query against the database, returning the result set.
       * Should the query fail due to a connection error, the connection is
       * marked as unhealthy.
       */
      async performIO(query) {
        const { sql, args } = query;
        const values = args.map((arg, i) => mapArg(arg, query.argTypes[i]));
        try {
          const result = await this.client.query({
            name: this.pgOptions?.statementNameGenerator?.(query),
            text: sql,
            values,
            rowMode: "array",
            types: {
              getTypeParser: /* @__PURE__ */ __name((oid, format) => {
                if (format === "text" && customParsers[oid]) {
                  return customParsers[oid];
                }
                return types2.getTypeParser(oid, format);
              }, "getTypeParser")
            }
          });
          return result;
        } catch (e) {
          this.onError(e);
        }
      }
      onError(error) {
        debug("Error in performIO: %O", error);
        throw new import_driver_adapter_utils2.DriverAdapterError(convertDriverError(error));
      }
    };
    var PgTransaction = class extends PgQueryable {
      static {
        __name(this, "PgTransaction");
      }
      constructor(client, options, pgOptions, cleanup) {
        super(client, pgOptions);
        this.options = options;
        this.pgOptions = pgOptions;
        this.cleanup = cleanup;
      }
      async commit() {
        debug(`[js::commit]`);
        this.cleanup?.();
        this.client.release();
      }
      async rollback() {
        debug(`[js::rollback]`);
        this.cleanup?.();
        this.client.release();
      }
      async createSavepoint(name2) {
        await this.executeRaw({ sql: `SAVEPOINT ${name2}`, args: [], argTypes: [] });
      }
      async rollbackToSavepoint(name2) {
        await this.executeRaw({ sql: `ROLLBACK TO SAVEPOINT ${name2}`, args: [], argTypes: [] });
      }
      async releaseSavepoint(name2) {
        await this.executeRaw({ sql: `RELEASE SAVEPOINT ${name2}`, args: [], argTypes: [] });
      }
    };
    var PrismaPgAdapter = class extends PgQueryable {
      static {
        __name(this, "PrismaPgAdapter");
      }
      constructor(client, pgOptions, release) {
        super(client);
        this.pgOptions = pgOptions;
        this.release = release;
      }
      async startTransaction(isolationLevel) {
        const options = {
          usePhantomQuery: false
        };
        const tag = "[js::startTransaction]";
        debug("%s options: %O", tag, options);
        const conn = await this.client.connect().catch((error) => this.onError(error));
        const onError = /* @__PURE__ */ __name((err) => {
          debug(`Error from pool connection: ${err.message} %O`, err);
          this.pgOptions?.onConnectionError?.(err);
        }, "onError");
        conn.on("error", onError);
        const cleanup = /* @__PURE__ */ __name(() => {
          conn.removeListener("error", onError);
        }, "cleanup");
        try {
          const tx = new PgTransaction(conn, options, this.pgOptions, cleanup);
          await tx.executeRaw({ sql: "BEGIN", args: [], argTypes: [] });
          if (isolationLevel) {
            await tx.executeRaw({
              sql: `SET TRANSACTION ISOLATION LEVEL ${isolationLevel}`,
              args: [],
              argTypes: []
            });
          }
          return tx;
        } catch (error) {
          cleanup();
          conn.release(error);
          this.onError(error);
        }
      }
      async executeScript(script) {
        const statements = script.split(";").map((stmt) => stmt.trim()).filter((stmt) => stmt.length > 0);
        for (const stmt of statements) {
          try {
            await this.client.query(stmt);
          } catch (error) {
            this.onError(error);
          }
        }
      }
      getConnectionInfo() {
        return {
          schemaName: this.pgOptions?.schema,
          supportsRelationJoins: true
        };
      }
      async dispose() {
        return this.release?.();
      }
      underlyingDriver() {
        return this.client;
      }
    };
    var PrismaPgAdapterFactory = class {
      static {
        __name(this, "PrismaPgAdapterFactory");
      }
      constructor(poolOrConfig, options) {
        this.options = options;
        if (poolOrConfig instanceof import_pg2.default.Pool) {
          this.externalPool = poolOrConfig;
          this.config = poolOrConfig.options;
        } else if (typeof poolOrConfig === "string") {
          this.externalPool = null;
          this.config = { connectionString: poolOrConfig };
        } else {
          this.externalPool = null;
          this.config = poolOrConfig;
        }
      }
      provider = "postgres";
      adapterName = name;
      config;
      externalPool;
      async connect() {
        const client = this.externalPool ?? new import_pg2.default.Pool(this.config);
        const onIdleClientError = /* @__PURE__ */ __name((err) => {
          debug(`Error from idle pool client: ${err.message} %O`, err);
          this.options?.onPoolError?.(err);
        }, "onIdleClientError");
        client.on("error", onIdleClientError);
        return new PrismaPgAdapter(client, this.options, async () => {
          if (this.externalPool) {
            if (this.options?.disposeExternalPool) {
              await this.externalPool.end();
              this.externalPool = null;
            } else {
              this.externalPool.removeListener("error", onIdleClientError);
            }
          } else {
            await client.end();
          }
        });
      }
      async connectToShadowDb() {
        const conn = await this.connect();
        const database = `prisma_migrate_shadow_db_${globalThis.crypto.randomUUID()}`;
        await conn.executeScript(`CREATE DATABASE "${database}"`);
        const client = new import_pg2.default.Pool({ ...this.config, database });
        return new PrismaPgAdapter(client, void 0, async () => {
          await conn.executeScript(`DROP DATABASE "${database}"`);
          await client.end();
        });
      }
    };
  }
});

// src/prismaClient.js
var require_prismaClient = __commonJS({
  "src/prismaClient.js"(exports, module) {
    init_modules_watch_stub();
    var { PrismaClient } = require_default2();
    var { PrismaPg: PrismaPg2 } = require_dist6();
    function createPrismaClient2(connectionString) {
      if (typeof connectionString !== "string" || connectionString.trim() === "") {
        throw new Error("Prisma connection string wajib dikonfigurasi.");
      }
      const adapter = new PrismaPg2({
        connectionString
      });
      return new PrismaClient({
        adapter
      });
    }
    __name(createPrismaClient2, "createPrismaClient");
    module.exports = {
      createPrismaClient: createPrismaClient2
    };
  }
});

// test/supabase/targetGuard.cjs
var require_targetGuard = __commonJS({
  "test/supabase/targetGuard.cjs"(exports, module) {
    init_modules_watch_stub();
    var APPROVED_TEST_HYPERDRIVE_ID2 = "1523186efbfc4628ad403fe9b58695a3";
    var FORBIDDEN_PRODUCTION_HYPERDRIVE_ID = "44ce2f5f514a4536bc892bf1c7a9030d";
    var EXPECTED_HYPERDRIVE_PORT = "5432";
    var SUPABASE_TEST_WORKER_ENTRY = "test/supabase/readOnlyWorker.mjs";
    function assertSafe(condition, message) {
      if (!condition) {
        throw new Error(message);
      }
    }
    __name(assertSafe, "assertSafe");
    function validateWranglerConfig(config) {
      assertSafe(config && typeof config === "object", "TEST config is required.");
      assertSafe(
        JSON.stringify(config).includes(FORBIDDEN_PRODUCTION_HYPERDRIVE_ID) === false,
        "Production Hyperdrive is forbidden."
      );
      assertSafe(
        config.name === "marchel-store-phase6c6-supabase-test" && config.main === SUPABASE_TEST_WORKER_ENTRY && config.workers_dev === false && config.vars?.NODE_ENV === "test" && config.vars?.SUPABASE_TEST_HYPERDRIVE_ID === APPROVED_TEST_HYPERDRIVE_ID2 && Array.isArray(config.hyperdrive) && config.hyperdrive.length === 1 && config.hyperdrive[0]?.binding === "HYPERDRIVE" && config.hyperdrive[0]?.id === APPROVED_TEST_HYPERDRIVE_ID2 && config.hyperdrive[0]?.remote === true,
        "TEST config does not match the approved isolated Hyperdrive binding."
      );
      const variableNames = Object.keys(config.vars || {});
      assertSafe(
        !variableNames.some(
          (name) => /(?:DATABASE_URL|NEON|SUPABASE.*URL|CONNECTION_STRING)/i.test(name)
        ),
        "Direct database URL variables are forbidden in TEST config."
      );
      return { hyperdriveId: APPROVED_TEST_HYPERDRIVE_ID2 };
    }
    __name(validateWranglerConfig, "validateWranglerConfig");
    function validateSupabaseBinding({
      bindingId,
      metadata,
      connectionString
    }) {
      assertSafe(
        bindingId !== FORBIDDEN_PRODUCTION_HYPERDRIVE_ID,
        "Production Hyperdrive is forbidden."
      );
      assertSafe(
        bindingId === APPROVED_TEST_HYPERDRIVE_ID2,
        "Hyperdrive binding is not the approved TEST resource."
      );
      assertSafe(
        metadata && metadata.id === APPROVED_TEST_HYPERDRIVE_ID2,
        "Hyperdrive origin metadata does not match the approved TEST resource."
      );
      const metadataHost = metadata.origin?.host;
      const metadataDatabase = metadata.origin?.database;
      const metadataPort = String(metadata.origin?.port ?? "");
      assertSafe(
        typeof metadataHost === "string" && typeof metadataDatabase === "string" && metadataPort === EXPECTED_HYPERDRIVE_PORT,
        "Hyperdrive origin metadata is incomplete."
      );
      const normalizedHost = metadataHost.toLowerCase().replace(/\.$/, "");
      const isSupabaseHost = normalizedHost.endsWith(".supabase.co") || normalizedHost.endsWith(".pooler.supabase.com");
      assertSafe(
        isSupabaseHost && !normalizedHost.includes("neon") && !normalizedHost.endsWith(".neon.tech"),
        "Hyperdrive origin is not an approved Supabase host."
      );
      assertSafe(
        metadataDatabase === "postgres",
        "Hyperdrive origin is not the expected Supabase database."
      );
      let runtimeUrl;
      try {
        runtimeUrl = new URL(connectionString);
      } catch {
        throw new Error("Runtime Hyperdrive connection is invalid.");
      }
      assertSafe(
        runtimeUrl.protocol === "postgres:" || runtimeUrl.protocol === "postgresql:",
        "Runtime Hyperdrive connection must use PostgreSQL."
      );
      let runtimeDatabase;
      try {
        runtimeDatabase = decodeURIComponent(runtimeUrl.pathname.slice(1));
      } catch {
        throw new Error("Runtime Hyperdrive connection is invalid.");
      }
      const runtimeHost = runtimeUrl.hostname.toLowerCase().replace(/\.$/, "");
      const expectedProxyHost = /^[a-f0-9]{32}\.hyperdrive\.local$/.test(runtimeHost);
      assertSafe(
        expectedProxyHost,
        "Runtime Hyperdrive connection host is not a valid Wrangler local proxy."
      );
      assertSafe(
        runtimeDatabase === APPROVED_TEST_HYPERDRIVE_ID2,
        "Runtime Hyperdrive connection path does not match the approved TEST resource."
      );
      assertSafe(
        (runtimeUrl.port || EXPECTED_HYPERDRIVE_PORT) === EXPECTED_HYPERDRIVE_PORT,
        "Runtime Hyperdrive connection port is invalid."
      );
      assertSafe(
        runtimeUrl.username.length > 0 && runtimeUrl.password.length > 0,
        "Runtime Hyperdrive connection credentials are missing."
      );
      return {
        host: normalizedHost,
        database: metadataDatabase,
        port: metadataPort
      };
    }
    __name(validateSupabaseBinding, "validateSupabaseBinding");
    function getRuntimeHostClass2(connectionString, verifiedHost) {
      let hostname;
      try {
        hostname = new URL(connectionString).hostname.toLowerCase().replace(/\.$/, "");
      } catch {
        return "unparseable";
      }
      if (hostname === verifiedHost.toLowerCase()) return "verified-origin";
      if (/^[a-f0-9]{32}\.hyperdrive\.local$/.test(hostname)) return "wrangler-proxy";
      if (hostname.endsWith(".neon.tech") || hostname.includes("neon")) return "neon-host";
      if (hostname.endsWith(".supabase.co") || hostname.endsWith(".pooler.supabase.com")) return "other-supabase-host";
      if (["127.0.0.1", "localhost", "::1"].includes(hostname)) return "loopback";
      if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.includes(":")) return "ip-host";
      return "other-host";
    }
    __name(getRuntimeHostClass2, "getRuntimeHostClass");
    function getRuntimeDatabaseClass2(connectionString, expectedHyperdriveId) {
      try {
        const database = decodeURIComponent(new URL(connectionString).pathname.slice(1));
        if (database === expectedHyperdriveId) return "approved-binding-id";
        if (!database) return "empty";
        return "different-database";
      } catch {
        return "unparseable";
      }
    }
    __name(getRuntimeDatabaseClass2, "getRuntimeDatabaseClass");
    async function withSupabaseTestPrisma2({ bindingId, metadata, connectionString }, createClient, run) {
      const target = validateSupabaseBinding({
        bindingId,
        metadata,
        connectionString
      });
      assertSafe(
        typeof createClient === "function" && typeof run === "function",
        "Prisma test callbacks are required."
      );
      const prisma = createClient(connectionString);
      try {
        return await run(prisma, target);
      } finally {
        await prisma.$disconnect();
      }
    }
    __name(withSupabaseTestPrisma2, "withSupabaseTestPrisma");
    module.exports = {
      APPROVED_TEST_HYPERDRIVE_ID: APPROVED_TEST_HYPERDRIVE_ID2,
      EXPECTED_HYPERDRIVE_PORT,
      FORBIDDEN_PRODUCTION_HYPERDRIVE_ID,
      getRuntimeDatabaseClass: getRuntimeDatabaseClass2,
      getRuntimeHostClass: getRuntimeHostClass2,
      validateSupabaseBinding,
      validateWranglerConfig,
      withSupabaseTestPrisma: withSupabaseTestPrisma2
    };
  }
});

// .wrangler/tmp/bundle-T5URuu/middleware-loader.entry.ts
init_modules_watch_stub();

// .wrangler/tmp/bundle-T5URuu/middleware-insertion-facade.js
init_modules_watch_stub();

// test/supabase/prismaCrudWorker.mjs
init_modules_watch_stub();
import { randomUUID } from "node:crypto";

// node_modules/bcryptjs/index.js
init_modules_watch_stub();
import nodeCrypto from "crypto";
var randomFallback = null;
function randomBytes(len) {
  try {
    return crypto.getRandomValues(new Uint8Array(len));
  } catch {
  }
  try {
    return nodeCrypto.randomBytes(len);
  } catch {
  }
  if (!randomFallback) {
    throw Error(
      "Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative"
    );
  }
  return randomFallback(len);
}
__name(randomBytes, "randomBytes");
function setRandomFallback(random) {
  randomFallback = random;
}
__name(setRandomFallback, "setRandomFallback");
function genSaltSync(rounds, seed_length) {
  rounds = rounds || GENSALT_DEFAULT_LOG2_ROUNDS;
  if (typeof rounds !== "number")
    throw Error(
      "Illegal arguments: " + typeof rounds + ", " + typeof seed_length
    );
  if (rounds < 4) rounds = 4;
  else if (rounds > 31) rounds = 31;
  var salt = [];
  salt.push("$2b$");
  if (rounds < 10) salt.push("0");
  salt.push(rounds.toString());
  salt.push("$");
  salt.push(base64_encode(randomBytes(BCRYPT_SALT_LEN), BCRYPT_SALT_LEN));
  return salt.join("");
}
__name(genSaltSync, "genSaltSync");
function genSalt(rounds, seed_length, callback) {
  if (typeof seed_length === "function")
    callback = seed_length, seed_length = void 0;
  if (typeof rounds === "function") callback = rounds, rounds = void 0;
  if (typeof rounds === "undefined") rounds = GENSALT_DEFAULT_LOG2_ROUNDS;
  else if (typeof rounds !== "number")
    throw Error("illegal arguments: " + typeof rounds);
  function _async(callback2) {
    nextTick(function() {
      try {
        callback2(null, genSaltSync(rounds));
      } catch (err) {
        callback2(err);
      }
    });
  }
  __name(_async, "_async");
  if (callback) {
    if (typeof callback !== "function")
      throw Error("Illegal callback: " + typeof callback);
    _async(callback);
  } else
    return new Promise(function(resolve, reject) {
      _async(function(err, res) {
        if (err) {
          reject(err);
          return;
        }
        resolve(res);
      });
    });
}
__name(genSalt, "genSalt");
function hashSync(password, salt) {
  if (typeof salt === "undefined") salt = GENSALT_DEFAULT_LOG2_ROUNDS;
  if (typeof salt === "number") salt = genSaltSync(salt);
  if (typeof password !== "string" || typeof salt !== "string")
    throw Error("Illegal arguments: " + typeof password + ", " + typeof salt);
  return _hash(password, salt);
}
__name(hashSync, "hashSync");
function hash(password, salt, callback, progressCallback) {
  function _async(callback2) {
    if (typeof password === "string" && typeof salt === "number")
      genSalt(salt, function(err, salt2) {
        _hash(password, salt2, callback2, progressCallback);
      });
    else if (typeof password === "string" && typeof salt === "string")
      _hash(password, salt, callback2, progressCallback);
    else
      nextTick(
        callback2.bind(
          this,
          Error("Illegal arguments: " + typeof password + ", " + typeof salt)
        )
      );
  }
  __name(_async, "_async");
  if (callback) {
    if (typeof callback !== "function")
      throw Error("Illegal callback: " + typeof callback);
    _async(callback);
  } else
    return new Promise(function(resolve, reject) {
      _async(function(err, res) {
        if (err) {
          reject(err);
          return;
        }
        resolve(res);
      });
    });
}
__name(hash, "hash");
function safeStringCompare(known, unknown) {
  var diff = known.length ^ unknown.length;
  for (var i = 0; i < known.length; ++i) {
    diff |= known.charCodeAt(i) ^ unknown.charCodeAt(i);
  }
  return diff === 0;
}
__name(safeStringCompare, "safeStringCompare");
function compareSync(password, hash2) {
  if (typeof password !== "string" || typeof hash2 !== "string")
    throw Error("Illegal arguments: " + typeof password + ", " + typeof hash2);
  if (hash2.length !== 60) return false;
  return safeStringCompare(
    hashSync(password, hash2.substring(0, hash2.length - 31)),
    hash2
  );
}
__name(compareSync, "compareSync");
function compare(password, hashValue, callback, progressCallback) {
  function _async(callback2) {
    if (typeof password !== "string" || typeof hashValue !== "string") {
      nextTick(
        callback2.bind(
          this,
          Error(
            "Illegal arguments: " + typeof password + ", " + typeof hashValue
          )
        )
      );
      return;
    }
    if (hashValue.length !== 60) {
      nextTick(callback2.bind(this, null, false));
      return;
    }
    hash(
      password,
      hashValue.substring(0, 29),
      function(err, comp) {
        if (err) callback2(err);
        else callback2(null, safeStringCompare(comp, hashValue));
      },
      progressCallback
    );
  }
  __name(_async, "_async");
  if (callback) {
    if (typeof callback !== "function")
      throw Error("Illegal callback: " + typeof callback);
    _async(callback);
  } else
    return new Promise(function(resolve, reject) {
      _async(function(err, res) {
        if (err) {
          reject(err);
          return;
        }
        resolve(res);
      });
    });
}
__name(compare, "compare");
function getRounds(hash2) {
  if (typeof hash2 !== "string")
    throw Error("Illegal arguments: " + typeof hash2);
  return parseInt(hash2.split("$")[2], 10);
}
__name(getRounds, "getRounds");
function getSalt(hash2) {
  if (typeof hash2 !== "string")
    throw Error("Illegal arguments: " + typeof hash2);
  if (hash2.length !== 60)
    throw Error("Illegal hash length: " + hash2.length + " != 60");
  return hash2.substring(0, 29);
}
__name(getSalt, "getSalt");
function truncates(password) {
  if (typeof password !== "string")
    throw Error("Illegal arguments: " + typeof password);
  return utf8Length(password) > 72;
}
__name(truncates, "truncates");
var nextTick = typeof setImmediate === "function" ? setImmediate : typeof scheduler === "object" && typeof scheduler.postTask === "function" ? scheduler.postTask.bind(scheduler) : setTimeout;
function utf8Length(string) {
  var len = 0, c = 0;
  for (var i = 0; i < string.length; ++i) {
    c = string.charCodeAt(i);
    if (c < 128) len += 1;
    else if (c < 2048) len += 2;
    else if ((c & 64512) === 55296 && (string.charCodeAt(i + 1) & 64512) === 56320) {
      ++i;
      len += 4;
    } else len += 3;
  }
  return len;
}
__name(utf8Length, "utf8Length");
function utf8Array(string) {
  var offset = 0, c1, c2;
  var buffer = new Array(utf8Length(string));
  for (var i = 0, k = string.length; i < k; ++i) {
    c1 = string.charCodeAt(i);
    if (c1 < 128) {
      buffer[offset++] = c1;
    } else if (c1 < 2048) {
      buffer[offset++] = c1 >> 6 | 192;
      buffer[offset++] = c1 & 63 | 128;
    } else if ((c1 & 64512) === 55296 && ((c2 = string.charCodeAt(i + 1)) & 64512) === 56320) {
      c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
      ++i;
      buffer[offset++] = c1 >> 18 | 240;
      buffer[offset++] = c1 >> 12 & 63 | 128;
      buffer[offset++] = c1 >> 6 & 63 | 128;
      buffer[offset++] = c1 & 63 | 128;
    } else {
      buffer[offset++] = c1 >> 12 | 224;
      buffer[offset++] = c1 >> 6 & 63 | 128;
      buffer[offset++] = c1 & 63 | 128;
    }
  }
  return buffer;
}
__name(utf8Array, "utf8Array");
var BASE64_CODE = "./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split("");
var BASE64_INDEX = [
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  0,
  1,
  54,
  55,
  56,
  57,
  58,
  59,
  60,
  61,
  62,
  63,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  -1,
  -1,
  -1,
  -1,
  -1,
  -1,
  28,
  29,
  30,
  31,
  32,
  33,
  34,
  35,
  36,
  37,
  38,
  39,
  40,
  41,
  42,
  43,
  44,
  45,
  46,
  47,
  48,
  49,
  50,
  51,
  52,
  53,
  -1,
  -1,
  -1,
  -1,
  -1
];
function base64_encode(b, len) {
  var off = 0, rs = [], c1, c2;
  if (len <= 0 || len > b.length) throw Error("Illegal len: " + len);
  while (off < len) {
    c1 = b[off++] & 255;
    rs.push(BASE64_CODE[c1 >> 2 & 63]);
    c1 = (c1 & 3) << 4;
    if (off >= len) {
      rs.push(BASE64_CODE[c1 & 63]);
      break;
    }
    c2 = b[off++] & 255;
    c1 |= c2 >> 4 & 15;
    rs.push(BASE64_CODE[c1 & 63]);
    c1 = (c2 & 15) << 2;
    if (off >= len) {
      rs.push(BASE64_CODE[c1 & 63]);
      break;
    }
    c2 = b[off++] & 255;
    c1 |= c2 >> 6 & 3;
    rs.push(BASE64_CODE[c1 & 63]);
    rs.push(BASE64_CODE[c2 & 63]);
  }
  return rs.join("");
}
__name(base64_encode, "base64_encode");
function base64_decode(s, len) {
  var off = 0, slen = s.length, olen = 0, rs = [], c1, c2, c3, c4, o, code;
  if (len <= 0) throw Error("Illegal len: " + len);
  while (off < slen - 1 && olen < len) {
    code = s.charCodeAt(off++);
    c1 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
    code = s.charCodeAt(off++);
    c2 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
    if (c1 == -1 || c2 == -1) break;
    o = c1 << 2 >>> 0;
    o |= (c2 & 48) >> 4;
    rs.push(String.fromCharCode(o));
    if (++olen >= len || off >= slen) break;
    code = s.charCodeAt(off++);
    c3 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
    if (c3 == -1) break;
    o = (c2 & 15) << 4 >>> 0;
    o |= (c3 & 60) >> 2;
    rs.push(String.fromCharCode(o));
    if (++olen >= len || off >= slen) break;
    code = s.charCodeAt(off++);
    c4 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
    o = (c3 & 3) << 6 >>> 0;
    o |= c4;
    rs.push(String.fromCharCode(o));
    ++olen;
  }
  var res = [];
  for (off = 0; off < olen; off++) res.push(rs[off].charCodeAt(0));
  return res;
}
__name(base64_decode, "base64_decode");
var BCRYPT_SALT_LEN = 16;
var GENSALT_DEFAULT_LOG2_ROUNDS = 10;
var BLOWFISH_NUM_ROUNDS = 16;
var MAX_EXECUTION_TIME = 100;
var P_ORIG = [
  608135816,
  2242054355,
  320440878,
  57701188,
  2752067618,
  698298832,
  137296536,
  3964562569,
  1160258022,
  953160567,
  3193202383,
  887688300,
  3232508343,
  3380367581,
  1065670069,
  3041331479,
  2450970073,
  2306472731
];
var S_ORIG = [
  3509652390,
  2564797868,
  805139163,
  3491422135,
  3101798381,
  1780907670,
  3128725573,
  4046225305,
  614570311,
  3012652279,
  134345442,
  2240740374,
  1667834072,
  1901547113,
  2757295779,
  4103290238,
  227898511,
  1921955416,
  1904987480,
  2182433518,
  2069144605,
  3260701109,
  2620446009,
  720527379,
  3318853667,
  677414384,
  3393288472,
  3101374703,
  2390351024,
  1614419982,
  1822297739,
  2954791486,
  3608508353,
  3174124327,
  2024746970,
  1432378464,
  3864339955,
  2857741204,
  1464375394,
  1676153920,
  1439316330,
  715854006,
  3033291828,
  289532110,
  2706671279,
  2087905683,
  3018724369,
  1668267050,
  732546397,
  1947742710,
  3462151702,
  2609353502,
  2950085171,
  1814351708,
  2050118529,
  680887927,
  999245976,
  1800124847,
  3300911131,
  1713906067,
  1641548236,
  4213287313,
  1216130144,
  1575780402,
  4018429277,
  3917837745,
  3693486850,
  3949271944,
  596196993,
  3549867205,
  258830323,
  2213823033,
  772490370,
  2760122372,
  1774776394,
  2652871518,
  566650946,
  4142492826,
  1728879713,
  2882767088,
  1783734482,
  3629395816,
  2517608232,
  2874225571,
  1861159788,
  326777828,
  3124490320,
  2130389656,
  2716951837,
  967770486,
  1724537150,
  2185432712,
  2364442137,
  1164943284,
  2105845187,
  998989502,
  3765401048,
  2244026483,
  1075463327,
  1455516326,
  1322494562,
  910128902,
  469688178,
  1117454909,
  936433444,
  3490320968,
  3675253459,
  1240580251,
  122909385,
  2157517691,
  634681816,
  4142456567,
  3825094682,
  3061402683,
  2540495037,
  79693498,
  3249098678,
  1084186820,
  1583128258,
  426386531,
  1761308591,
  1047286709,
  322548459,
  995290223,
  1845252383,
  2603652396,
  3431023940,
  2942221577,
  3202600964,
  3727903485,
  1712269319,
  422464435,
  3234572375,
  1170764815,
  3523960633,
  3117677531,
  1434042557,
  442511882,
  3600875718,
  1076654713,
  1738483198,
  4213154764,
  2393238008,
  3677496056,
  1014306527,
  4251020053,
  793779912,
  2902807211,
  842905082,
  4246964064,
  1395751752,
  1040244610,
  2656851899,
  3396308128,
  445077038,
  3742853595,
  3577915638,
  679411651,
  2892444358,
  2354009459,
  1767581616,
  3150600392,
  3791627101,
  3102740896,
  284835224,
  4246832056,
  1258075500,
  768725851,
  2589189241,
  3069724005,
  3532540348,
  1274779536,
  3789419226,
  2764799539,
  1660621633,
  3471099624,
  4011903706,
  913787905,
  3497959166,
  737222580,
  2514213453,
  2928710040,
  3937242737,
  1804850592,
  3499020752,
  2949064160,
  2386320175,
  2390070455,
  2415321851,
  4061277028,
  2290661394,
  2416832540,
  1336762016,
  1754252060,
  3520065937,
  3014181293,
  791618072,
  3188594551,
  3933548030,
  2332172193,
  3852520463,
  3043980520,
  413987798,
  3465142937,
  3030929376,
  4245938359,
  2093235073,
  3534596313,
  375366246,
  2157278981,
  2479649556,
  555357303,
  3870105701,
  2008414854,
  3344188149,
  4221384143,
  3956125452,
  2067696032,
  3594591187,
  2921233993,
  2428461,
  544322398,
  577241275,
  1471733935,
  610547355,
  4027169054,
  1432588573,
  1507829418,
  2025931657,
  3646575487,
  545086370,
  48609733,
  2200306550,
  1653985193,
  298326376,
  1316178497,
  3007786442,
  2064951626,
  458293330,
  2589141269,
  3591329599,
  3164325604,
  727753846,
  2179363840,
  146436021,
  1461446943,
  4069977195,
  705550613,
  3059967265,
  3887724982,
  4281599278,
  3313849956,
  1404054877,
  2845806497,
  146425753,
  1854211946,
  1266315497,
  3048417604,
  3681880366,
  3289982499,
  290971e4,
  1235738493,
  2632868024,
  2414719590,
  3970600049,
  1771706367,
  1449415276,
  3266420449,
  422970021,
  1963543593,
  2690192192,
  3826793022,
  1062508698,
  1531092325,
  1804592342,
  2583117782,
  2714934279,
  4024971509,
  1294809318,
  4028980673,
  1289560198,
  2221992742,
  1669523910,
  35572830,
  157838143,
  1052438473,
  1016535060,
  1802137761,
  1753167236,
  1386275462,
  3080475397,
  2857371447,
  1040679964,
  2145300060,
  2390574316,
  1461121720,
  2956646967,
  4031777805,
  4028374788,
  33600511,
  2920084762,
  1018524850,
  629373528,
  3691585981,
  3515945977,
  2091462646,
  2486323059,
  586499841,
  988145025,
  935516892,
  3367335476,
  2599673255,
  2839830854,
  265290510,
  3972581182,
  2759138881,
  3795373465,
  1005194799,
  847297441,
  406762289,
  1314163512,
  1332590856,
  1866599683,
  4127851711,
  750260880,
  613907577,
  1450815602,
  3165620655,
  3734664991,
  3650291728,
  3012275730,
  3704569646,
  1427272223,
  778793252,
  1343938022,
  2676280711,
  2052605720,
  1946737175,
  3164576444,
  3914038668,
  3967478842,
  3682934266,
  1661551462,
  3294938066,
  4011595847,
  840292616,
  3712170807,
  616741398,
  312560963,
  711312465,
  1351876610,
  322626781,
  1910503582,
  271666773,
  2175563734,
  1594956187,
  70604529,
  3617834859,
  1007753275,
  1495573769,
  4069517037,
  2549218298,
  2663038764,
  504708206,
  2263041392,
  3941167025,
  2249088522,
  1514023603,
  1998579484,
  1312622330,
  694541497,
  2582060303,
  2151582166,
  1382467621,
  776784248,
  2618340202,
  3323268794,
  2497899128,
  2784771155,
  503983604,
  4076293799,
  907881277,
  423175695,
  432175456,
  1378068232,
  4145222326,
  3954048622,
  3938656102,
  3820766613,
  2793130115,
  2977904593,
  26017576,
  3274890735,
  3194772133,
  1700274565,
  1756076034,
  4006520079,
  3677328699,
  720338349,
  1533947780,
  354530856,
  688349552,
  3973924725,
  1637815568,
  332179504,
  3949051286,
  53804574,
  2852348879,
  3044236432,
  1282449977,
  3583942155,
  3416972820,
  4006381244,
  1617046695,
  2628476075,
  3002303598,
  1686838959,
  431878346,
  2686675385,
  1700445008,
  1080580658,
  1009431731,
  832498133,
  3223435511,
  2605976345,
  2271191193,
  2516031870,
  1648197032,
  4164389018,
  2548247927,
  300782431,
  375919233,
  238389289,
  3353747414,
  2531188641,
  2019080857,
  1475708069,
  455242339,
  2609103871,
  448939670,
  3451063019,
  1395535956,
  2413381860,
  1841049896,
  1491858159,
  885456874,
  4264095073,
  4001119347,
  1565136089,
  3898914787,
  1108368660,
  540939232,
  1173283510,
  2745871338,
  3681308437,
  4207628240,
  3343053890,
  4016749493,
  1699691293,
  1103962373,
  3625875870,
  2256883143,
  3830138730,
  1031889488,
  3479347698,
  1535977030,
  4236805024,
  3251091107,
  2132092099,
  1774941330,
  1199868427,
  1452454533,
  157007616,
  2904115357,
  342012276,
  595725824,
  1480756522,
  206960106,
  497939518,
  591360097,
  863170706,
  2375253569,
  3596610801,
  1814182875,
  2094937945,
  3421402208,
  1082520231,
  3463918190,
  2785509508,
  435703966,
  3908032597,
  1641649973,
  2842273706,
  3305899714,
  1510255612,
  2148256476,
  2655287854,
  3276092548,
  4258621189,
  236887753,
  3681803219,
  274041037,
  1734335097,
  3815195456,
  3317970021,
  1899903192,
  1026095262,
  4050517792,
  356393447,
  2410691914,
  3873677099,
  3682840055,
  3913112168,
  2491498743,
  4132185628,
  2489919796,
  1091903735,
  1979897079,
  3170134830,
  3567386728,
  3557303409,
  857797738,
  1136121015,
  1342202287,
  507115054,
  2535736646,
  337727348,
  3213592640,
  1301675037,
  2528481711,
  1895095763,
  1721773893,
  3216771564,
  62756741,
  2142006736,
  835421444,
  2531993523,
  1442658625,
  3659876326,
  2882144922,
  676362277,
  1392781812,
  170690266,
  3921047035,
  1759253602,
  3611846912,
  1745797284,
  664899054,
  1329594018,
  3901205900,
  3045908486,
  2062866102,
  2865634940,
  3543621612,
  3464012697,
  1080764994,
  553557557,
  3656615353,
  3996768171,
  991055499,
  499776247,
  1265440854,
  648242737,
  3940784050,
  980351604,
  3713745714,
  1749149687,
  3396870395,
  4211799374,
  3640570775,
  1161844396,
  3125318951,
  1431517754,
  545492359,
  4268468663,
  3499529547,
  1437099964,
  2702547544,
  3433638243,
  2581715763,
  2787789398,
  1060185593,
  1593081372,
  2418618748,
  4260947970,
  69676912,
  2159744348,
  86519011,
  2512459080,
  3838209314,
  1220612927,
  3339683548,
  133810670,
  1090789135,
  1078426020,
  1569222167,
  845107691,
  3583754449,
  4072456591,
  1091646820,
  628848692,
  1613405280,
  3757631651,
  526609435,
  236106946,
  48312990,
  2942717905,
  3402727701,
  1797494240,
  859738849,
  992217954,
  4005476642,
  2243076622,
  3870952857,
  3732016268,
  765654824,
  3490871365,
  2511836413,
  1685915746,
  3888969200,
  1414112111,
  2273134842,
  3281911079,
  4080962846,
  172450625,
  2569994100,
  980381355,
  4109958455,
  2819808352,
  2716589560,
  2568741196,
  3681446669,
  3329971472,
  1835478071,
  660984891,
  3704678404,
  4045999559,
  3422617507,
  3040415634,
  1762651403,
  1719377915,
  3470491036,
  2693910283,
  3642056355,
  3138596744,
  1364962596,
  2073328063,
  1983633131,
  926494387,
  3423689081,
  2150032023,
  4096667949,
  1749200295,
  3328846651,
  309677260,
  2016342300,
  1779581495,
  3079819751,
  111262694,
  1274766160,
  443224088,
  298511866,
  1025883608,
  3806446537,
  1145181785,
  168956806,
  3641502830,
  3584813610,
  1689216846,
  3666258015,
  3200248200,
  1692713982,
  2646376535,
  4042768518,
  1618508792,
  1610833997,
  3523052358,
  4130873264,
  2001055236,
  3610705100,
  2202168115,
  4028541809,
  2961195399,
  1006657119,
  2006996926,
  3186142756,
  1430667929,
  3210227297,
  1314452623,
  4074634658,
  4101304120,
  2273951170,
  1399257539,
  3367210612,
  3027628629,
  1190975929,
  2062231137,
  2333990788,
  2221543033,
  2438960610,
  1181637006,
  548689776,
  2362791313,
  3372408396,
  3104550113,
  3145860560,
  296247880,
  1970579870,
  3078560182,
  3769228297,
  1714227617,
  3291629107,
  3898220290,
  166772364,
  1251581989,
  493813264,
  448347421,
  195405023,
  2709975567,
  677966185,
  3703036547,
  1463355134,
  2715995803,
  1338867538,
  1343315457,
  2802222074,
  2684532164,
  233230375,
  2599980071,
  2000651841,
  3277868038,
  1638401717,
  4028070440,
  3237316320,
  6314154,
  819756386,
  300326615,
  590932579,
  1405279636,
  3267499572,
  3150704214,
  2428286686,
  3959192993,
  3461946742,
  1862657033,
  1266418056,
  963775037,
  2089974820,
  2263052895,
  1917689273,
  448879540,
  3550394620,
  3981727096,
  150775221,
  3627908307,
  1303187396,
  508620638,
  2975983352,
  2726630617,
  1817252668,
  1876281319,
  1457606340,
  908771278,
  3720792119,
  3617206836,
  2455994898,
  1729034894,
  1080033504,
  976866871,
  3556439503,
  2881648439,
  1522871579,
  1555064734,
  1336096578,
  3548522304,
  2579274686,
  3574697629,
  3205460757,
  3593280638,
  3338716283,
  3079412587,
  564236357,
  2993598910,
  1781952180,
  1464380207,
  3163844217,
  3332601554,
  1699332808,
  1393555694,
  1183702653,
  3581086237,
  1288719814,
  691649499,
  2847557200,
  2895455976,
  3193889540,
  2717570544,
  1781354906,
  1676643554,
  2592534050,
  3230253752,
  1126444790,
  2770207658,
  2633158820,
  2210423226,
  2615765581,
  2414155088,
  3127139286,
  673620729,
  2805611233,
  1269405062,
  4015350505,
  3341807571,
  4149409754,
  1057255273,
  2012875353,
  2162469141,
  2276492801,
  2601117357,
  993977747,
  3918593370,
  2654263191,
  753973209,
  36408145,
  2530585658,
  25011837,
  3520020182,
  2088578344,
  530523599,
  2918365339,
  1524020338,
  1518925132,
  3760827505,
  3759777254,
  1202760957,
  3985898139,
  3906192525,
  674977740,
  4174734889,
  2031300136,
  2019492241,
  3983892565,
  4153806404,
  3822280332,
  352677332,
  2297720250,
  60907813,
  90501309,
  3286998549,
  1016092578,
  2535922412,
  2839152426,
  457141659,
  509813237,
  4120667899,
  652014361,
  1966332200,
  2975202805,
  55981186,
  2327461051,
  676427537,
  3255491064,
  2882294119,
  3433927263,
  1307055953,
  942726286,
  933058658,
  2468411793,
  3933900994,
  4215176142,
  1361170020,
  2001714738,
  2830558078,
  3274259782,
  1222529897,
  1679025792,
  2729314320,
  3714953764,
  1770335741,
  151462246,
  3013232138,
  1682292957,
  1483529935,
  471910574,
  1539241949,
  458788160,
  3436315007,
  1807016891,
  3718408830,
  978976581,
  1043663428,
  3165965781,
  1927990952,
  4200891579,
  2372276910,
  3208408903,
  3533431907,
  1412390302,
  2931980059,
  4132332400,
  1947078029,
  3881505623,
  4168226417,
  2941484381,
  1077988104,
  1320477388,
  886195818,
  18198404,
  3786409e3,
  2509781533,
  112762804,
  3463356488,
  1866414978,
  891333506,
  18488651,
  661792760,
  1628790961,
  3885187036,
  3141171499,
  876946877,
  2693282273,
  1372485963,
  791857591,
  2686433993,
  3759982718,
  3167212022,
  3472953795,
  2716379847,
  445679433,
  3561995674,
  3504004811,
  3574258232,
  54117162,
  3331405415,
  2381918588,
  3769707343,
  4154350007,
  1140177722,
  4074052095,
  668550556,
  3214352940,
  367459370,
  261225585,
  2610173221,
  4209349473,
  3468074219,
  3265815641,
  314222801,
  3066103646,
  3808782860,
  282218597,
  3406013506,
  3773591054,
  379116347,
  1285071038,
  846784868,
  2669647154,
  3771962079,
  3550491691,
  2305946142,
  453669953,
  1268987020,
  3317592352,
  3279303384,
  3744833421,
  2610507566,
  3859509063,
  266596637,
  3847019092,
  517658769,
  3462560207,
  3443424879,
  370717030,
  4247526661,
  2224018117,
  4143653529,
  4112773975,
  2788324899,
  2477274417,
  1456262402,
  2901442914,
  1517677493,
  1846949527,
  2295493580,
  3734397586,
  2176403920,
  1280348187,
  1908823572,
  3871786941,
  846861322,
  1172426758,
  3287448474,
  3383383037,
  1655181056,
  3139813346,
  901632758,
  1897031941,
  2986607138,
  3066810236,
  3447102507,
  1393639104,
  373351379,
  950779232,
  625454576,
  3124240540,
  4148612726,
  2007998917,
  544563296,
  2244738638,
  2330496472,
  2058025392,
  1291430526,
  424198748,
  50039436,
  29584100,
  3605783033,
  2429876329,
  2791104160,
  1057563949,
  3255363231,
  3075367218,
  3463963227,
  1469046755,
  985887462
];
var C_ORIG = [
  1332899944,
  1700884034,
  1701343084,
  1684370003,
  1668446532,
  1869963892
];
function _encipher(lr, off, P, S) {
  var n, l = lr[off], r = lr[off + 1];
  l ^= P[0];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[1];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[2];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[3];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[4];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[5];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[6];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[7];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[8];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[9];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[10];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[11];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[12];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[13];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[14];
  n = S[l >>> 24];
  n += S[256 | l >> 16 & 255];
  n ^= S[512 | l >> 8 & 255];
  n += S[768 | l & 255];
  r ^= n ^ P[15];
  n = S[r >>> 24];
  n += S[256 | r >> 16 & 255];
  n ^= S[512 | r >> 8 & 255];
  n += S[768 | r & 255];
  l ^= n ^ P[16];
  lr[off] = r ^ P[BLOWFISH_NUM_ROUNDS + 1];
  lr[off + 1] = l;
  return lr;
}
__name(_encipher, "_encipher");
function _streamtoword(data, offp) {
  for (var i = 0, word = 0; i < 4; ++i)
    word = word << 8 | data[offp] & 255, offp = (offp + 1) % data.length;
  return { key: word, offp };
}
__name(_streamtoword, "_streamtoword");
function _key(key, P, S) {
  var offset = 0, lr = [0, 0], plen = P.length, slen = S.length, sw;
  for (var i = 0; i < plen; i++)
    sw = _streamtoword(key, offset), offset = sw.offp, P[i] = P[i] ^ sw.key;
  for (i = 0; i < plen; i += 2)
    lr = _encipher(lr, 0, P, S), P[i] = lr[0], P[i + 1] = lr[1];
  for (i = 0; i < slen; i += 2)
    lr = _encipher(lr, 0, P, S), S[i] = lr[0], S[i + 1] = lr[1];
}
__name(_key, "_key");
function _ekskey(data, key, P, S) {
  var offp = 0, lr = [0, 0], plen = P.length, slen = S.length, sw;
  for (var i = 0; i < plen; i++)
    sw = _streamtoword(key, offp), offp = sw.offp, P[i] = P[i] ^ sw.key;
  offp = 0;
  for (i = 0; i < plen; i += 2)
    sw = _streamtoword(data, offp), offp = sw.offp, lr[0] ^= sw.key, sw = _streamtoword(data, offp), offp = sw.offp, lr[1] ^= sw.key, lr = _encipher(lr, 0, P, S), P[i] = lr[0], P[i + 1] = lr[1];
  for (i = 0; i < slen; i += 2)
    sw = _streamtoword(data, offp), offp = sw.offp, lr[0] ^= sw.key, sw = _streamtoword(data, offp), offp = sw.offp, lr[1] ^= sw.key, lr = _encipher(lr, 0, P, S), S[i] = lr[0], S[i + 1] = lr[1];
}
__name(_ekskey, "_ekskey");
function _crypt(b, salt, rounds, callback, progressCallback) {
  var cdata = C_ORIG.slice(), clen = cdata.length, err;
  if (rounds < 4 || rounds > 31) {
    err = Error("Illegal number of rounds (4-31): " + rounds);
    if (callback) {
      nextTick(callback.bind(this, err));
      return;
    } else throw err;
  }
  if (salt.length !== BCRYPT_SALT_LEN) {
    err = Error(
      "Illegal salt length: " + salt.length + " != " + BCRYPT_SALT_LEN
    );
    if (callback) {
      nextTick(callback.bind(this, err));
      return;
    } else throw err;
  }
  rounds = 1 << rounds >>> 0;
  var P, S, i = 0, j;
  if (typeof Int32Array === "function") {
    P = new Int32Array(P_ORIG);
    S = new Int32Array(S_ORIG);
  } else {
    P = P_ORIG.slice();
    S = S_ORIG.slice();
  }
  _ekskey(salt, b, P, S);
  function next() {
    if (progressCallback) progressCallback(i / rounds);
    if (i < rounds) {
      var start = Date.now();
      for (; i < rounds; ) {
        i = i + 1;
        _key(b, P, S);
        _key(salt, P, S);
        if (Date.now() - start > MAX_EXECUTION_TIME) break;
      }
    } else {
      for (i = 0; i < 64; i++)
        for (j = 0; j < clen >> 1; j++) _encipher(cdata, j << 1, P, S);
      var ret = [];
      for (i = 0; i < clen; i++)
        ret.push((cdata[i] >> 24 & 255) >>> 0), ret.push((cdata[i] >> 16 & 255) >>> 0), ret.push((cdata[i] >> 8 & 255) >>> 0), ret.push((cdata[i] & 255) >>> 0);
      if (callback) {
        callback(null, ret);
        return;
      } else return ret;
    }
    if (callback) nextTick(next);
  }
  __name(next, "next");
  if (typeof callback !== "undefined") {
    next();
  } else {
    var res;
    while (true) if (typeof (res = next()) !== "undefined") return res || [];
  }
}
__name(_crypt, "_crypt");
function _hash(password, salt, callback, progressCallback) {
  var err;
  if (typeof password !== "string" || typeof salt !== "string") {
    err = Error("Invalid string / salt: Not a string");
    if (callback) {
      nextTick(callback.bind(this, err));
      return;
    } else throw err;
  }
  var minor, offset;
  if (salt.charAt(0) !== "$" || salt.charAt(1) !== "2") {
    err = Error("Invalid salt version: " + salt.substring(0, 2));
    if (callback) {
      nextTick(callback.bind(this, err));
      return;
    } else throw err;
  }
  if (salt.charAt(2) === "$") minor = String.fromCharCode(0), offset = 3;
  else {
    minor = salt.charAt(2);
    if (minor !== "a" && minor !== "b" && minor !== "y" || salt.charAt(3) !== "$") {
      err = Error("Invalid salt revision: " + salt.substring(2, 4));
      if (callback) {
        nextTick(callback.bind(this, err));
        return;
      } else throw err;
    }
    offset = 4;
  }
  if (salt.charAt(offset + 2) > "$") {
    err = Error("Missing salt rounds");
    if (callback) {
      nextTick(callback.bind(this, err));
      return;
    } else throw err;
  }
  var r1 = parseInt(salt.substring(offset, offset + 1), 10) * 10, r2 = parseInt(salt.substring(offset + 1, offset + 2), 10), rounds = r1 + r2, real_salt = salt.substring(offset + 3, offset + 25);
  password += minor >= "a" ? "\0" : "";
  var passwordb = utf8Array(password), saltb = base64_decode(real_salt, BCRYPT_SALT_LEN);
  function finish(bytes) {
    var res = [];
    res.push("$2");
    if (minor >= "a") res.push(minor);
    res.push("$");
    if (rounds < 10) res.push("0");
    res.push(rounds.toString());
    res.push("$");
    res.push(base64_encode(saltb, saltb.length));
    res.push(base64_encode(bytes, C_ORIG.length * 4 - 1));
    return res.join("");
  }
  __name(finish, "finish");
  if (typeof callback == "undefined")
    return finish(_crypt(passwordb, saltb, rounds));
  else {
    _crypt(
      passwordb,
      saltb,
      rounds,
      function(err2, bytes) {
        if (err2) callback(err2, null);
        else callback(null, finish(bytes));
      },
      progressCallback
    );
  }
}
__name(_hash, "_hash");
function encodeBase64(bytes, length) {
  return base64_encode(bytes, length);
}
__name(encodeBase64, "encodeBase64");
function decodeBase64(string, length) {
  return base64_decode(string, length);
}
__name(decodeBase64, "decodeBase64");
var bcryptjs_default = {
  setRandomFallback,
  genSaltSync,
  genSalt,
  hashSync,
  hash,
  compareSync,
  compare,
  getRounds,
  getSalt,
  truncates,
  encodeBase64,
  decodeBase64
};

// test/supabase/prismaCrudWorker.mjs
var import_prismaClient = __toESM(require_prismaClient(), 1);
var import_targetGuard = __toESM(require_targetGuard(), 1);
var { createPrismaClient } = import_prismaClient.default;
var {
  APPROVED_TEST_HYPERDRIVE_ID,
  getRuntimeDatabaseClass,
  getRuntimeHostClass,
  withSupabaseTestPrisma
} = import_targetGuard.default;
var PATH = "/__phase6c7/prisma-user-crud";
var SAFE_TARGET_REASONS = /* @__PURE__ */ new Set([
  "Production Hyperdrive is forbidden.",
  "Hyperdrive binding is not the approved TEST resource.",
  "Hyperdrive origin metadata does not match the approved TEST resource.",
  "Hyperdrive origin metadata is incomplete.",
  "Hyperdrive origin is not an approved Supabase host.",
  "Hyperdrive origin is not the expected Supabase database.",
  "Runtime Hyperdrive connection is invalid.",
  "Runtime Hyperdrive connection must use PostgreSQL.",
  "Runtime Hyperdrive connection host is not a valid Wrangler local proxy.",
  "Runtime Hyperdrive connection path does not match the approved TEST resource.",
  "Runtime Hyperdrive connection port is invalid.",
  "Runtime Hyperdrive connection credentials are missing."
]);
function json(status, body) {
  return Response.json(body, { status });
}
__name(json, "json");
function metadataFromEnv(env) {
  return {
    id: env.SUPABASE_TEST_METADATA_ID,
    origin: {
      host: env.SUPABASE_TEST_ORIGIN_HOST,
      database: env.SUPABASE_TEST_ORIGIN_DATABASE,
      port: env.SUPABASE_TEST_ORIGIN_PORT
    }
  };
}
__name(metadataFromEnv, "metadataFromEnv");
async function runUserCrud(prisma) {
  const runId = randomUUID();
  const userId = `phase6c7_${runId.replaceAll("-", "")}`;
  const email = `phase6c7-${runId}@example.test`;
  const initialName = `PHASE6C7_TEST_${runId}`;
  const updatedName = `${initialName}_UPDATED`;
  let cleanupStatus = "not-created";
  let primaryError;
  let result;
  try {
    const passwordHash = await bcryptjs_default.hash(randomUUID(), 10);
    const created = await prisma.user.create({
      data: {
        id: userId,
        name: initialName,
        email,
        password: passwordHash
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true
      }
    });
    if (created.id !== userId) {
      throw new Error("Created test user ID did not match the generated test ID.");
    }
    cleanupStatus = "pending";
    if (created.name !== initialName || created.email !== email || created.role !== "CUSTOMER" || !(created.createdAt instanceof Date)) {
      throw new Error("Created test user did not match expected values.");
    }
    const read = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true }
    });
    if (!read || read.id !== userId || read.name !== initialName || read.email !== email) {
      throw new Error("Created test user could not be read back.");
    }
    const updated = await prisma.user.updateMany({
      where: { id: userId, email, name: initialName },
      data: { name: updatedName }
    });
    if (updated.count !== 1) {
      throw new Error("Owned test user update did not affect exactly one row.");
    }
    const verifiedUpdate = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true }
    });
    if (!verifiedUpdate || verifiedUpdate.id !== userId || verifiedUpdate.name !== updatedName || verifiedUpdate.email !== email) {
      throw new Error("Updated test user did not match expected values.");
    }
    result = {
      status: "OK",
      testId: runId,
      recordId: userId,
      createReadUpdate: "passed"
    };
  } catch (error) {
    primaryError = error;
  } finally {
    try {
      const ownedRecord = await prisma.user.findFirst({
        where: {
          id: userId,
          email,
          name: { in: [initialName, updatedName] }
        },
        select: { id: true, name: true }
      });
      if (ownedRecord) {
        const deleted = await prisma.user.deleteMany({
          where: { id: userId, email, name: ownedRecord.name }
        });
        if (deleted.count !== 1) {
          throw new Error("Cleanup did not delete exactly the owned test user.");
        }
      }
      const remaining = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true }
      });
      if (remaining) {
        throw new Error("Test user remained after cleanup.");
      }
      cleanupStatus = ownedRecord ? "verified-deleted" : "verified-absent";
    } catch {
      cleanupStatus = "failed";
    }
  }
  if (primaryError || cleanupStatus === "failed") {
    return {
      status: "ERROR",
      error: primaryError ? "PRISMA_USER_CRUD_FAILED" : "TEST_RECORD_CLEANUP_FAILED",
      recordId: userId,
      cleanupStatus
    };
  }
  return { ...result, recordId: userId, cleanupStatus };
}
__name(runUserCrud, "runUserCrud");
var prismaCrudWorker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== PATH) return json(404, { error: "NOT_FOUND" });
    if (request.method === "GET") return json(200, { status: "READY" });
    if (request.method !== "POST") {
      return json(405, { error: "METHOD_NOT_ALLOWED" });
    }
    let targetValidated = false;
    try {
      if (env.NODE_ENV !== "test" || env.SUPABASE_TEST_HYPERDRIVE_ID !== APPROVED_TEST_HYPERDRIVE_ID || typeof env.HYPERDRIVE?.connectionString !== "string") {
        return json(503, { error: "TEST_TARGET_UNAVAILABLE" });
      }
      const result = await withSupabaseTestPrisma(
        {
          bindingId: env.SUPABASE_TEST_HYPERDRIVE_ID,
          metadata: metadataFromEnv(env),
          connectionString: env.HYPERDRIVE.connectionString
        },
        (connectionString) => {
          targetValidated = true;
          return createPrismaClient(connectionString);
        },
        runUserCrud
      );
      return json(result.status === "OK" ? 200 : 500, result);
    } catch (error) {
      const errorName = typeof error?.name === "string" && /^[A-Za-z0-9_.-]{1,48}$/.test(error.name) ? error.name : "Error";
      console.error(JSON.stringify({
        event: "phase6c7_prisma_user_crud_failed",
        stage: targetValidated ? "database-test" : "target-validation",
        errorName
      }));
      const body = {
        error: targetValidated ? "PRISMA_USER_CRUD_FAILED" : "TARGET_REJECTED",
        ...targetValidated ? {} : {
          reason: SAFE_TARGET_REASONS.has(error?.message) ? error.message : "Target validation failed.",
          runtimeHostClass: getRuntimeHostClass(
            env.HYPERDRIVE?.connectionString,
            env.SUPABASE_TEST_ORIGIN_HOST || ""
          ),
          runtimeDatabaseClass: getRuntimeDatabaseClass(
            env.HYPERDRIVE?.connectionString,
            APPROVED_TEST_HYPERDRIVE_ID
          )
        }
      };
      return json(targetValidated ? 500 : 503, body);
    }
  }
};

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
init_modules_watch_stub();
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
init_modules_watch_stub();
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-T5URuu/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = prismaCrudWorker_default;

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
init_modules_watch_stub();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-T5URuu/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
/*! Bundled license information:

@prisma/client-runtime-utils/dist/index.js:
  (*! Bundled license information:
  
  decimal.js/decimal.mjs:
    (*!
     *  decimal.js v10.5.0
     *  An arbitrary-precision Decimal type for JavaScript.
     *  https://github.com/MikeMcl/decimal.js
     *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
     *  MIT Licence
     *)
  *)
*/
//# sourceMappingURL=prismaCrudWorker.js.map
