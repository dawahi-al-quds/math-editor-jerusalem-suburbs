/* محوَّل إلى صيغة JavaScript قديمة (ES5) ليعمل على محرك وورد ٢٠١٩ القديم
   وعلى كل الإصدارات. لا تُدخل صيغاً حديثة هنا دون إعادة التحويل. */
/**
 * Copyright (c) 2014-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

var runtime = (function (exports) {
  "use strict";

  var Op = Object.prototype;
  var hasOwn = Op.hasOwnProperty;
  var defineProperty = Object.defineProperty || function (obj, key, desc) { obj[key] = desc.value; };
  var undefined; // More compressible than void 0.
  var $Symbol = typeof Symbol === "function" ? Symbol : {};
  var iteratorSymbol = $Symbol.iterator || "@@iterator";
  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";

  function define(obj, key, value) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
    return obj[key];
  }
  try {
    // IE 8 has a broken Object.defineProperty that only works on DOM objects.
    define({}, "");
  } catch (err) {
    define = function(obj, key, value) {
      return obj[key] = value;
    };
  }

  function wrap(innerFn, outerFn, self, tryLocsList) {
    // If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
    var generator = Object.create(protoGenerator.prototype);
    var context = new Context(tryLocsList || []);

    // The ._invoke method unifies the implementations of the .next,
    // .throw, and .return methods.
    defineProperty(generator, "_invoke", { value: makeInvokeMethod(innerFn, self, context) });

    return generator;
  }
  exports.wrap = wrap;

  // Try/catch helper to minimize deoptimizations. Returns a completion
  // record like context.tryEntries[i].completion. This interface could
  // have been (and was previously) designed to take a closure to be
  // invoked without arguments, but in all the cases we care about we
  // already have an existing method we want to call, so there's no need
  // to create a new function object. We can even get away with assuming
  // the method takes exactly one argument, since that happens to be true
  // in every case, so we don't have to touch the arguments object. The
  // only additional allocation required is the completion record, which
  // has a stable shape and so hopefully should be cheap to allocate.
  function tryCatch(fn, obj, arg) {
    try {
      return { type: "normal", arg: fn.call(obj, arg) };
    } catch (err) {
      return { type: "throw", arg: err };
    }
  }

  var GenStateSuspendedStart = "suspendedStart";
  var GenStateSuspendedYield = "suspendedYield";
  var GenStateExecuting = "executing";
  var GenStateCompleted = "completed";

  // Returning this object from the innerFn has the same effect as
  // breaking out of the dispatch switch statement.
  var ContinueSentinel = {};

  // Dummy constructor functions that we use as the .constructor and
  // .constructor.prototype properties for functions that return Generator
  // objects. For full spec compliance, you may wish to configure your
  // minifier not to mangle the names of these two functions.
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}

  // This is a polyfill for %IteratorPrototype% for environments that
  // don't natively support it.
  var IteratorPrototype = {};
  define(IteratorPrototype, iteratorSymbol, function () {
    return this;
  });

  var getProto = Object.getPrototypeOf;
  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
  if (NativeIteratorPrototype &&
      NativeIteratorPrototype !== Op &&
      hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
    // This environment has a native %IteratorPrototype%; use it instead
    // of the polyfill.
    IteratorPrototype = NativeIteratorPrototype;
  }

  var Gp = GeneratorFunctionPrototype.prototype =
    Generator.prototype = Object.create(IteratorPrototype);
  GeneratorFunction.prototype = GeneratorFunctionPrototype;
  defineProperty(Gp, "constructor", { value: GeneratorFunctionPrototype, configurable: true });
  defineProperty(
    GeneratorFunctionPrototype,
    "constructor",
    { value: GeneratorFunction, configurable: true }
  );
  GeneratorFunction.displayName = define(
    GeneratorFunctionPrototype,
    toStringTagSymbol,
    "GeneratorFunction"
  );

  // Helper for defining the .next, .throw, and .return methods of the
  // Iterator interface in terms of a single ._invoke method.
  function defineIteratorMethods(prototype) {
    ["next", "throw", "return"].forEach(function(method) {
      define(prototype, method, function(arg) {
        return this._invoke(method, arg);
      });
    });
  }

  exports.isGeneratorFunction = function(genFun) {
    var ctor = typeof genFun === "function" && genFun.constructor;
    return ctor
      ? ctor === GeneratorFunction ||
        // For the native GeneratorFunction constructor, the best we can
        // do is to check its .name property.
        (ctor.displayName || ctor.name) === "GeneratorFunction"
      : false;
  };

  exports.mark = function(genFun) {
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
    } else {
      genFun.__proto__ = GeneratorFunctionPrototype;
      define(genFun, toStringTagSymbol, "GeneratorFunction");
    }
    genFun.prototype = Object.create(Gp);
    return genFun;
  };

  // Within the body of any async function, `await x` is transformed to
  // `yield regeneratorRuntime.awrap(x)`, so that the runtime can test
  // `hasOwn.call(value, "__await")` to determine if the yielded value is
  // meant to be awaited.
  exports.awrap = function(arg) {
    return { __await: arg };
  };

  function AsyncIterator(generator, PromiseImpl) {
    function invoke(method, arg, resolve, reject) {
      var record = tryCatch(generator[method], generator, arg);
      if (record.type === "throw") {
        reject(record.arg);
      } else {
        var result = record.arg;
        var value = result.value;
        if (value &&
            typeof value === "object" &&
            hasOwn.call(value, "__await")) {
          return PromiseImpl.resolve(value.__await).then(function(value) {
            invoke("next", value, resolve, reject);
          }, function(err) {
            invoke("throw", err, resolve, reject);
          });
        }

        return PromiseImpl.resolve(value).then(function(unwrapped) {
          // When a yielded Promise is resolved, its final value becomes
          // the .value of the Promise<{value,done}> result for the
          // current iteration.
          result.value = unwrapped;
          resolve(result);
        }, function(error) {
          // If a rejected Promise was yielded, throw the rejection back
          // into the async generator function so it can be handled there.
          return invoke("throw", error, resolve, reject);
        });
      }
    }

    var previousPromise;

    function enqueue(method, arg) {
      function callInvokeWithMethodAndArg() {
        return new PromiseImpl(function(resolve, reject) {
          invoke(method, arg, resolve, reject);
        });
      }

      return previousPromise =
        // If enqueue has been called before, then we want to wait until
        // all previous Promises have been resolved before calling invoke,
        // so that results are always delivered in the correct order. If
        // enqueue has not been called before, then it is important to
        // call invoke immediately, without waiting on a callback to fire,
        // so that the async generator function has the opportunity to do
        // any necessary setup in a predictable way. This predictability
        // is why the Promise constructor synchronously invokes its
        // executor callback, and why async functions synchronously
        // execute code before the first await. Since we implement simple
        // async functions in terms of async generators, it is especially
        // important to get this right, even though it requires care.
        previousPromise ? previousPromise.then(
          callInvokeWithMethodAndArg,
          // Avoid propagating failures to Promises returned by later
          // invocations of the iterator.
          callInvokeWithMethodAndArg
        ) : callInvokeWithMethodAndArg();
    }

    // Define the unified helper method that is used to implement .next,
    // .throw, and .return (see defineIteratorMethods).
    defineProperty(this, "_invoke", { value: enqueue });
  }

  defineIteratorMethods(AsyncIterator.prototype);
  define(AsyncIterator.prototype, asyncIteratorSymbol, function () {
    return this;
  });
  exports.AsyncIterator = AsyncIterator;

  // Note that simple async functions are implemented on top of
  // AsyncIterator objects; they just return a Promise for the value of
  // the final result produced by the iterator.
  exports.async = function(innerFn, outerFn, self, tryLocsList, PromiseImpl) {
    if (PromiseImpl === void 0) PromiseImpl = Promise;

    var iter = new AsyncIterator(
      wrap(innerFn, outerFn, self, tryLocsList),
      PromiseImpl
    );

    return exports.isGeneratorFunction(outerFn)
      ? iter // If outerFn is a generator, return the full iterator.
      : iter.next().then(function(result) {
          return result.done ? result.value : iter.next();
        });
  };

  function makeInvokeMethod(innerFn, self, context) {
    var state = GenStateSuspendedStart;

    return function invoke(method, arg) {
      if (state === GenStateExecuting) {
        throw new Error("Generator is already running");
      }

      if (state === GenStateCompleted) {
        if (method === "throw") {
          throw arg;
        }

        // Be forgiving, per GeneratorResume behavior specified since ES2015:
        // ES2015 spec, step 3: https://262.ecma-international.org/6.0/#sec-generatorresume
        // Latest spec, step 2: https://tc39.es/ecma262/#sec-generatorresume
        return doneResult();
      }

      context.method = method;
      context.arg = arg;

      while (true) {
        var delegate = context.delegate;
        if (delegate) {
          var delegateResult = maybeInvokeDelegate(delegate, context);
          if (delegateResult) {
            if (delegateResult === ContinueSentinel) continue;
            return delegateResult;
          }
        }

        if (context.method === "next") {
          // Setting context._sent for legacy support of Babel's
          // function.sent implementation.
          context.sent = context._sent = context.arg;

        } else if (context.method === "throw") {
          if (state === GenStateSuspendedStart) {
            state = GenStateCompleted;
            throw context.arg;
          }

          context.dispatchException(context.arg);

        } else if (context.method === "return") {
          context.abrupt("return", context.arg);
        }

        state = GenStateExecuting;

        var record = tryCatch(innerFn, self, context);
        if (record.type === "normal") {
          // If an exception is thrown from innerFn, we leave state ===
          // GenStateExecuting and loop back for another invocation.
          state = context.done
            ? GenStateCompleted
            : GenStateSuspendedYield;

          if (record.arg === ContinueSentinel) {
            continue;
          }

          return {
            value: record.arg,
            done: context.done
          };

        } else if (record.type === "throw") {
          state = GenStateCompleted;
          // Dispatch the exception by looping back around to the
          // context.dispatchException(context.arg) call above.
          context.method = "throw";
          context.arg = record.arg;
        }
      }
    };
  }

  // Call delegate.iterator[context.method](context.arg) and handle the
  // result, either by returning a { value, done } result from the
  // delegate iterator, or by modifying context.method and context.arg,
  // setting context.delegate to null, and returning the ContinueSentinel.
  function maybeInvokeDelegate(delegate, context) {
    var methodName = context.method;
    var method = delegate.iterator[methodName];
    if (method === undefined) {
      // A .throw or .return when the delegate iterator has no .throw
      // method, or a missing .next method, always terminate the
      // yield* loop.
      context.delegate = null;

      // Note: ["return"] must be used for ES3 parsing compatibility.
      if (methodName === "throw" && delegate.iterator["return"]) {
        // If the delegate iterator has a return method, give it a
        // chance to clean up.
        context.method = "return";
        context.arg = undefined;
        maybeInvokeDelegate(delegate, context);

        if (context.method === "throw") {
          // If maybeInvokeDelegate(context) changed context.method from
          // "return" to "throw", let that override the TypeError below.
          return ContinueSentinel;
        }
      }
      if (methodName !== "return") {
        context.method = "throw";
        context.arg = new TypeError(
          "The iterator does not provide a '" + methodName + "' method");
      }

      return ContinueSentinel;
    }

    var record = tryCatch(method, delegate.iterator, context.arg);

    if (record.type === "throw") {
      context.method = "throw";
      context.arg = record.arg;
      context.delegate = null;
      return ContinueSentinel;
    }

    var info = record.arg;

    if (! info) {
      context.method = "throw";
      context.arg = new TypeError("iterator result is not an object");
      context.delegate = null;
      return ContinueSentinel;
    }

    if (info.done) {
      // Assign the result of the finished delegate to the temporary
      // variable specified by delegate.resultName (see delegateYield).
      context[delegate.resultName] = info.value;

      // Resume execution at the desired location (see delegateYield).
      context.next = delegate.nextLoc;

      // If context.method was "throw" but the delegate handled the
      // exception, let the outer generator proceed normally. If
      // context.method was "next", forget context.arg since it has been
      // "consumed" by the delegate iterator. If context.method was
      // "return", allow the original .return call to continue in the
      // outer generator.
      if (context.method !== "return") {
        context.method = "next";
        context.arg = undefined;
      }

    } else {
      // Re-yield the result returned by the delegate method.
      return info;
    }

    // The delegate iterator is finished, so forget it and continue with
    // the outer generator.
    context.delegate = null;
    return ContinueSentinel;
  }

  // Define Generator.prototype.{next,throw,return} in terms of the
  // unified ._invoke helper method.
  defineIteratorMethods(Gp);

  define(Gp, toStringTagSymbol, "Generator");

  // A Generator should always return itself as the iterator object when the
  // @@iterator function is called on it. Some browsers' implementations of the
  // iterator prototype chain incorrectly implement this, causing the Generator
  // object to not be returned from this call. This ensures that doesn't happen.
  // See https://github.com/facebook/regenerator/issues/274 for more details.
  define(Gp, iteratorSymbol, function() {
    return this;
  });

  define(Gp, "toString", function() {
    return "[object Generator]";
  });

  function pushTryEntry(locs) {
    var entry = { tryLoc: locs[0] };

    if (1 in locs) {
      entry.catchLoc = locs[1];
    }

    if (2 in locs) {
      entry.finallyLoc = locs[2];
      entry.afterLoc = locs[3];
    }

    this.tryEntries.push(entry);
  }

  function resetTryEntry(entry) {
    var record = entry.completion || {};
    record.type = "normal";
    delete record.arg;
    entry.completion = record;
  }

  function Context(tryLocsList) {
    // The root entry object (effectively a try statement without a catch
    // or a finally block) gives us a place to store values thrown from
    // locations where there is no enclosing try statement.
    this.tryEntries = [{ tryLoc: "root" }];
    tryLocsList.forEach(pushTryEntry, this);
    this.reset(true);
  }

  exports.keys = function(val) {
    var object = Object(val);
    var keys = [];
    for (var key in object) {
      keys.push(key);
    }
    keys.reverse();

    // Rather than returning an object with a next method, we keep
    // things simple and return the next function itself.
    return function next() {
      while (keys.length) {
        var key = keys.pop();
        if (key in object) {
          next.value = key;
          next.done = false;
          return next;
        }
      }

      // To avoid creating an additional object, we just hang the .value
      // and .done properties off the next function object itself. This
      // also ensures that the minifier will not anonymize the function.
      next.done = true;
      return next;
    };
  };

  function values(iterable) {
    if (iterable != null) {
      var iteratorMethod = iterable[iteratorSymbol];
      if (iteratorMethod) {
        return iteratorMethod.call(iterable);
      }

      if (typeof iterable.next === "function") {
        return iterable;
      }

      if (!isNaN(iterable.length)) {
        var i = -1, next = function next() {
          while (++i < iterable.length) {
            if (hasOwn.call(iterable, i)) {
              next.value = iterable[i];
              next.done = false;
              return next;
            }
          }

          next.value = undefined;
          next.done = true;

          return next;
        };

        return next.next = next;
      }
    }

    throw new TypeError(typeof iterable + " is not iterable");
  }
  exports.values = values;

  function doneResult() {
    return { value: undefined, done: true };
  }

  Context.prototype = {
    constructor: Context,

    reset: function(skipTempReset) {
      this.prev = 0;
      this.next = 0;
      // Resetting context._sent for legacy support of Babel's
      // function.sent implementation.
      this.sent = this._sent = undefined;
      this.done = false;
      this.delegate = null;

      this.method = "next";
      this.arg = undefined;

      this.tryEntries.forEach(resetTryEntry);

      if (!skipTempReset) {
        for (var name in this) {
          // Not sure about the optimal order of these conditions:
          if (name.charAt(0) === "t" &&
              hasOwn.call(this, name) &&
              !isNaN(+name.slice(1))) {
            this[name] = undefined;
          }
        }
      }
    },

    stop: function() {
      this.done = true;

      var rootEntry = this.tryEntries[0];
      var rootRecord = rootEntry.completion;
      if (rootRecord.type === "throw") {
        throw rootRecord.arg;
      }

      return this.rval;
    },

    dispatchException: function(exception) {
      if (this.done) {
        throw exception;
      }

      var context = this;
      function handle(loc, caught) {
        record.type = "throw";
        record.arg = exception;
        context.next = loc;

        if (caught) {
          // If the dispatched exception was caught by a catch block,
          // then let that catch block handle the exception normally.
          context.method = "next";
          context.arg = undefined;
        }

        return !! caught;
      }

      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        var record = entry.completion;

        if (entry.tryLoc === "root") {
          // Exception thrown outside of any try block that could handle
          // it, so set the completion value of the entire function to
          // throw the exception.
          return handle("end");
        }

        if (entry.tryLoc <= this.prev) {
          var hasCatch = hasOwn.call(entry, "catchLoc");
          var hasFinally = hasOwn.call(entry, "finallyLoc");

          if (hasCatch && hasFinally) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            } else if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else if (hasCatch) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            }

          } else if (hasFinally) {
            if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else {
            throw new Error("try statement without catch or finally");
          }
        }
      }
    },

    abrupt: function(type, arg) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc <= this.prev &&
            hasOwn.call(entry, "finallyLoc") &&
            this.prev < entry.finallyLoc) {
          var finallyEntry = entry;
          break;
        }
      }

      if (finallyEntry &&
          (type === "break" ||
           type === "continue") &&
          finallyEntry.tryLoc <= arg &&
          arg <= finallyEntry.finallyLoc) {
        // Ignore the finally entry if control is not jumping to a
        // location outside the try/catch block.
        finallyEntry = null;
      }

      var record = finallyEntry ? finallyEntry.completion : {};
      record.type = type;
      record.arg = arg;

      if (finallyEntry) {
        this.method = "next";
        this.next = finallyEntry.finallyLoc;
        return ContinueSentinel;
      }

      return this.complete(record);
    },

    complete: function(record, afterLoc) {
      if (record.type === "throw") {
        throw record.arg;
      }

      if (record.type === "break" ||
          record.type === "continue") {
        this.next = record.arg;
      } else if (record.type === "return") {
        this.rval = this.arg = record.arg;
        this.method = "return";
        this.next = "end";
      } else if (record.type === "normal" && afterLoc) {
        this.next = afterLoc;
      }

      return ContinueSentinel;
    },

    finish: function(finallyLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.finallyLoc === finallyLoc) {
          this.complete(entry.completion, entry.afterLoc);
          resetTryEntry(entry);
          return ContinueSentinel;
        }
      }
    },

    "catch": function(tryLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc === tryLoc) {
          var record = entry.completion;
          if (record.type === "throw") {
            var thrown = record.arg;
            resetTryEntry(entry);
          }
          return thrown;
        }
      }

      // The context.catch method must only be called with a location
      // argument that corresponds to a known catch block.
      throw new Error("illegal catch attempt");
    },

    delegateYield: function(iterable, resultName, nextLoc) {
      this.delegate = {
        iterator: values(iterable),
        resultName: resultName,
        nextLoc: nextLoc
      };

      if (this.method === "next") {
        // Deliberately forget the last sent value so that we don't
        // accidentally pass it on to the delegate.
        this.arg = undefined;
      }

      return ContinueSentinel;
    }
  };

  // Regardless of whether this script is executing as a CommonJS module
  // or not, return the runtime object so that we can declare the variable
  // regeneratorRuntime in the outer scope, which allows this module to be
  // injected easily by `bin/regenerator --include-runtime script.js`.
  return exports;

}(
  // If this script is executing as a CommonJS module, use module.exports
  // as the regeneratorRuntime namespace. Otherwise create a new empty
  // object. Either way, the resulting object will be used to initialize
  // the regeneratorRuntime variable at the top of this file.
  typeof module === "object" ? module.exports : {}
));

try {
  regeneratorRuntime = runtime;
} catch (accidentalStrictMode) {
  // This module should not be running in strict mode, so the above
  // assignment should always work unless something is misconfigured. Just
  // in case runtime.js accidentally runs in strict mode, in modern engines
  // we can explicitly access globalThis. In older engines we can escape
  // strict mode using a global Function call. This could conceivably fail
  // if a Content Security Policy forbids using Function, but in that case
  // the proper solution is to fix the accidental strict mode problem. If
  // you've misconfigured your bundler to force strict mode and applied a
  // CSP to forbid Function, and you're not willing to fix either of those
  // problems, please detail your unique predicament in a GitHub issue.
  if (typeof globalThis === "object") {
    globalThis.regeneratorRuntime = runtime;
  } else {
    Function("r", "regeneratorRuntime = r")(runtime);
  }
}

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["id"];
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _callSpread(a, e, l) { return a.apply(e, l); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n.return; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* خطّاط برو / Math Writer Pro — ملف مستقل لا يغيّر الميزات المجانية.
   تنبيه: التحقق يجري داخل المتصفح، ولا يوجد هنا أي سر. المفتاحان أدناه «عامّان» للتحقق من التوقيع فقط. */
(function () {
  'use strict';

  var CONFIG = {
    /* الصق هنا المفتاح العام الذي تنشئه أداة إصدار الأكواد، مثل: {x:'...',y:'...'} */
    PROD_KEY: null,
    /* مفتاح الاختبار: أكواده تعمل فقط مع ?test=1 وحتى التاريخ أدناه. اجعله null قبل البيع. */
    TEST_KEY: {
      x: 'deXo9_R2PAxDMHxBOZptcpwPt_vOQPui_iVM2tW30i0',
      y: 'jho-X8YbeK0H3iQp8j2j9ZqilLUbbQux1283hMtgjuI'
    },
    TEST_UNTIL: '2027-01-31',
    WHATSAPP: '',
    /* رقم دولي بلا + ولا أصفار بادئة، مثل 9705XXXXXXXX */
    EMAIL: '',
    FALLBACK_CONTACT: 'https://github.com/dawahi-al-quds/math-editor-jerusalem-suburbs/issues'
  };
  var EN = window.kmLang === 'en';
  var t = function t(ar, en) {
    return EN ? en : ar;
  };
  var num = function num(v) {
    return EN ? String(v) : String(v).replace(/\d/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[d];
    });
  };
  var $ = function $(id) {
    return document.getElementById(id);
  };
  var h = function h(tag, attrs) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) {
      var v = attrs[k];
      if (k === 'on') Object.assign(e, v);else if (k === 'class') e.className = v;else if (v !== undefined && v !== false) e.setAttribute(k, v);
    }
    for (var _len = arguments.length, kids = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
      kids[_key - 2] = arguments[_key];
    }
    kids.flat().forEach(function (c) {
      if (c !== null && c !== undefined && c !== false) e.append(c);
    });
    return e;
  };
  var button = function button(label, fn, cls) {
    return h('button', {
      type: 'button',
      class: cls,
      on: {
        onclick: fn
      }
    }, label);
  };
  var load_ = function load_(k, d) {
    try {
      var _JSON$parse;
      return (_JSON$parse = JSON.parse(localStorage.getItem(k))) !== null && _JSON$parse !== void 0 ? _JSON$parse : d;
    } catch (e) {
      return d;
    }
  };
  var save_ = function save_(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  };
  var clone = function clone(x) {
    return JSON.parse(JSON.stringify(x));
  };
  var utf8 = function utf8(s) {
    if (window.TextEncoder) return new TextEncoder().encode(s);
    var u = unescape(encodeURIComponent(s)),
      a = new Uint8Array(u.length);
    for (var i = 0; i < u.length; i++) a[i] = u.charCodeAt(i);
    return a;
  };
  var utf8decode = function utf8decode(b) {
    if (window.TextDecoder) return new TextDecoder().decode(b);
    var u = '';
    var a = new Uint8Array(b);
    for (var i = 0; i < a.length; i++) u += String.fromCharCode(a[i]);
    return decodeURIComponent(escape(u));
  };
  var fileText = function fileText(f) {
    return f.text ? f.text() : new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () {
        return res(r.result);
      };
      r.onerror = function () {
        return rej(r.error);
      };
      r.readAsText(f);
    });
  };

  /* ═════════ الترخيص ═════════ */
  var lic = null;
  var testMode = /[?&]test=1(&|$)/.test(location.search);
  var unb64 = function unb64(s) {
    return Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), function (c) {
      return c.charCodeAt(0);
    });
  };
  var today = function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  function verify(_x) {
    return _verify.apply(this, arguments);
  }
  function _verify() {
    _verify = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(code) {
      var p, keys, _i, _keys, _keys$_i, k, test, key, d, _t6;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            p = String(code).replace(/\s+/g, '').split('.');
            if (!(p.length !== 3 || p[0] !== 'KM1')) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2, {
              err: 'format'
            });
          case 1:
            if (!(!window.crypto || !crypto.subtle)) {
              _context7.n = 2;
              break;
            }
            return _context7.a(2, {
              err: 'nocrypto'
            });
          case 2:
            keys = [];
            if (CONFIG.PROD_KEY) keys.push([CONFIG.PROD_KEY, false]);
            if (CONFIG.TEST_KEY && testMode && today() <= CONFIG.TEST_UNTIL) keys.push([CONFIG.TEST_KEY, true]);
            if (keys.length) {
              _context7.n = 3;
              break;
            }
            return _context7.a(2, {
              err: 'nokey'
            });
          case 3:
            _context7.p = 3;
            _i = 0, _keys = keys;
          case 4:
            if (!(_i < _keys.length)) {
              _context7.n = 11;
              break;
            }
            _keys$_i = _slicedToArray(_keys[_i], 2), k = _keys$_i[0], test = _keys$_i[1];
            _context7.n = 5;
            return crypto.subtle.importKey('jwk', {
              kty: 'EC',
              crv: 'P-256',
              x: k.x,
              y: k.y
            }, {
              name: 'ECDSA',
              namedCurve: 'P-256'
            }, false, ['verify']);
          case 5:
            key = _context7.v;
            _context7.n = 6;
            return crypto.subtle.verify({
              name: 'ECDSA',
              hash: 'SHA-256'
            }, key, unb64(p[2]), utf8(p[1]));
          case 6:
            if (_context7.v) {
              _context7.n = 7;
              break;
            }
            return _context7.a(3, 10);
          case 7:
            d = JSON.parse(utf8decode(unb64(p[1])));
            if (!(!['t', 's'].includes(d.p) || !/^\d{4}-\d{2}-\d{2}$/.test(d.e))) {
              _context7.n = 8;
              break;
            }
            return _context7.a(2, {
              err: 'format'
            });
          case 8:
            if (!(today() > d.e)) {
              _context7.n = 9;
              break;
            }
            return _context7.a(2, {
              err: 'expired',
              exp: d.e
            });
          case 9:
            return _context7.a(2, {
              plan: d.p,
              exp: d.e,
              id: d.id,
              test: test
            });
          case 10:
            _i++;
            _context7.n = 4;
            break;
          case 11:
            return _context7.a(2, {
              err: 'sig'
            });
          case 12:
            _context7.p = 12;
            _t6 = _context7.v;
            return _context7.a(2, {
              err: 'format'
            });
        }
      }, _callee7, null, [[3, 12]]);
    }));
    return _verify.apply(this, arguments);
  }
  var ERR = {
    format: t('صيغة الكود غير صحيحة. انسخه كاملًا ثم الصقه.', 'The code is not in the right format. Copy and paste it in full.'),
    sig: t('هذا الكود غير صالح.', 'This code is not valid.'),
    expired: t('انتهت صلاحية هذا الكود.', 'This code has expired.'),
    nokey: t('التفعيل غير متاح بعد. تواصل مع البائع.', 'Activation is not available yet. Contact the seller.'),
    nocrypto: t('متصفحك لا يدعم التحقق. افتح التطبيق برابط https في متصفح حديث.', 'Your browser cannot verify codes. Open the app over https in a modern browser.'),
    clock: t('تاريخ الجهاز غير صحيح. اضبطه ثم أعد المحاولة.', 'The device date looks wrong. Fix it and try again.')
  };
  function refresh() {
    return _refresh.apply(this, arguments);
  }
  function _refresh() {
    _refresh = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
      var code, seen;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            code = load_('khattat_pro', null);
            lic = null;
            if (code) {
              _context8.n = 1;
              break;
            }
            return _context8.a(2);
          case 1:
            seen = load_('khattat_seen', '');
            if (!(seen && Date.parse(seen) - Date.parse(today()) > 2 * 864e5)) {
              _context8.n = 2;
              break;
            }
            lic = {
              err: 'clock'
            };
            return _context8.a(2);
          case 2:
            if (today() > seen) save_('khattat_seen', today());
            _context8.n = 3;
            return verify(code);
          case 3:
            lic = _context8.v;
          case 4:
            return _context8.a(2);
        }
      }, _callee8);
    }));
    return _refresh.apply(this, arguments);
  }
  var active = function active() {
    return !!(lic && !lic.err);
  };
  var PLAN = {
    t: t('المعلم', 'Teacher'),
    s: t('المدرسة', 'School')
  };
  var date = function date(s) {
    return num(s.split('-').reverse().join('/'));
  };

  /* ═════════ بنك الأسئلة ═════════
     [السؤال، Question، المعادلة، الإجابة، Answer، معادلة الإجابة] */
  var BANK = [['5', ['جمع الكسور', 'Adding fractions'], [['احسب:', 'Calculate:', 'F[ ١ ; ٥ ] + F[ ٢ ; ٥ ] =', '', '', 'F[ ٣ ; ٥ ]'], ['احسب:', 'Calculate:', 'F[ ١ ; ٢ ] + F[ ١ ; ٤ ] =', '', '', 'F[ ٣ ; ٤ ]'], ['احسب:', 'Calculate:', 'F[ ٢ ; ٣ ] − F[ ١ ; ٦ ] =', '', '', 'F[ ١ ; ٢ ]'], ['قرأ طالب ثلث كتاب يوم السبت وربعه يوم الأحد. ما الكسر الذي قرأه؟', 'A student read one third of a book on Saturday and one quarter on Sunday. What fraction did he read?', '', '', '', 'F[ ٧ ; ١٢ ]']]], ['5', ['المساحة والمحيط', 'Area and perimeter'], [['مستطيل طوله ٨ سم وعرضه ٥ سم. جد مساحته.', 'A rectangle is 8 cm long and 5 cm wide. Find its area.', '', '٤٠ سم²', '40 cm²', ''], ['مستطيل طوله ٨ سم وعرضه ٥ سم. جد محيطه.', 'A rectangle is 8 cm long and 5 cm wide. Find its perimeter.', '', '٢٦ سم', '26 cm', ''], ['مربع محيطه ٣٦ سم. جد مساحته.', 'A square has a perimeter of 36 cm. Find its area.', '', '٨١ سم²', '81 cm²', ''], ['مثلث قاعدته ١٠ سم وارتفاعه ٦ سم. جد مساحته.', 'A triangle has base 10 cm and height 6 cm. Find its area.', '', '٣٠ سم²', '30 cm²', '']]], ['6', ['النسبة المئوية', 'Percentages'], [['جد ٢٥٪ من ٨٠.', 'Find 25% of 80.', '', '٢٠', '20', ''], ['اكتب الكسر في صورة نسبة مئوية:', 'Write the fraction as a percentage:', 'F[ ٣ ; ٥ ]', '٦٠٪', '60%', ''], ['ثمن حقيبة ١٢٠ شيكلًا، وعليها خصم ١٠٪. ما ثمنها بعد الخصم؟', 'A bag costs 120 shekels with a 10% discount. What is the new price?', '', '١٠٨ شواكل', '108 shekels', ''], ['نجح ١٨ طالبًا من أصل ٢٤. ما النسبة المئوية للناجحين؟', '18 out of 24 students passed. What percentage passed?', '', '٧٥٪', '75%', '']]], ['6', ['النسبة والتناسب', 'Ratio and proportion'], [['اكتب النسبة ١٢ إلى ١٨ في أبسط صورة.', 'Write the ratio 12 to 18 in simplest form.', '', '٢ إلى ٣', '2 to 3', ''], ['جد قيمة س:', 'Find x:', 'F[ س ; ٨ ] = F[ ٣ ; ٤ ]', '', '', 'س = ٦'], ['ثمن ٤ دفاتر ١٠ شواكل. ما ثمن ١٠ دفاتر من النوع نفسه؟', '4 notebooks cost 10 shekels. What do 10 such notebooks cost?', '', '٢٥ شيكلًا', '25 shekels', '']]], ['7', ['الأعداد الصحيحة', 'Integers'], [['احسب:', 'Calculate:', '( − ٧ ) + ١٢ =', '٥', '5', ''], ['احسب:', 'Calculate:', '٤ − ٩ =', '', '', '− ٥'], ['احسب:', 'Calculate:', '( − ٦ ) × ( − ٣ ) =', '١٨', '18', ''], ['احسب:', 'Calculate:', '( − ٢٠ ) ÷ ٤ =', '', '', '− ٥']]], ['7', ['المعادلات الخطية', 'Linear equations'], [['حل المعادلة:', 'Solve:', 'س + ٧ = ١٥', '', '', 'س = ٨'], ['حل المعادلة:', 'Solve:', '٣ س − ٤ = ١١', '', '', 'س = ٥'], ['حل المعادلة:', 'Solve:', '٢ ( س + ١ ) = ١٠', '', '', 'س = ٤'], ['عدد إذا ضُرب في ٥ ثم أُضيف إليه ٢ كان الناتج ٣٧. ما العدد؟', 'A number is multiplied by 5, then 2 is added, giving 37. What is the number?', '', '٧', '7', '']]], ['8', ['القوى والجذور', 'Powers and roots'], [['بسّط:', 'Simplify:', '٢ ^[ ٣ ] × ٢ ^[ ٤ ]', '', '', '٢ ^[ ٧ ] = ١٢٨'], ['جد قيمة:', 'Evaluate:', 'R[ ١٤٤ ]', '١٢', '12', ''], ['جد قيمة:', 'Evaluate:', 'R[ ٩ + ١٦ ]', '٥', '5', ''], ['بسّط:', 'Simplify:', 'F[ ٥ ^[ ٦ ] ; ٥ ^[ ٤ ] ]', '', '', '٥ ^[ ٢ ] = ٢٥']]], ['8', ['نظرية فيثاغورس', 'Pythagorean theorem'], [['مثلث قائم الزاوية ضلعا القائمة فيه ٦ سم و٨ سم. جد طول الوتر.', 'A right triangle has legs 6 cm and 8 cm. Find the hypotenuse.', '', '١٠ سم', '10 cm', ''], ['مثلث قائم الزاوية طول وتره ١٣ سم وأحد ضلعي القائمة ٥ سم. جد طول الضلع الآخر.', 'A right triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.', '', '١٢ سم', '12 cm', ''], ['هل الأطوال ٨، ١٥، ١٧ تصلح أضلاعًا لمثلث قائم الزاوية؟', 'Can 8, 15, 17 be the sides of a right triangle?', '', 'نعم', 'Yes', '']]], ['9', ['المعادلات التربيعية', 'Quadratic equations'], [['حل المعادلة:', 'Solve:', 'س ^[ ٢ ] − ٩ = ٠', '', '', 'س = ± ٣'], ['حل المعادلة:', 'Solve:', 'س ^[ ٢ ] − ٥ س + ٦ = ٠', '', '', 'س = ٢ ، س = ٣'], ['جد مميز المعادلة:', 'Find the discriminant:', 'س ^[ ٢ ] + ٢ س + ٥ = ٠', '', '', '− ١٦'], ['حل المعادلة:', 'Solve:', 'س ^[ ٢ ] + ٤ س = ٠', '', '', 'س = ٠ ، س = − ٤']]], ['9', ['نظام معادلتين خطيتين', 'Systems of linear equations'], [['حل النظام: س + ص = ١٠، س − ص = ٤', 'Solve the system: x + y = 10, x − y = 4', '', 'س = ٧، ص = ٣', 'x = 7, y = 3', ''], ['حل النظام: ص = ٢س، س + ص = ١٢', 'Solve the system: y = 2x, x + y = 12', '', 'س = ٤، ص = ٨', 'x = 4, y = 8', ''], ['حل النظام: ٢س + ص = ٧، س − ص = ٢', 'Solve the system: 2x + y = 7, x − y = 2', '', 'س = ٣، ص = ١', 'x = 3, y = 1', '']]]];
  var nodes = function nodes(src) {
    if (!src) return null;
    var a = parse(src);
    return EN ? window.kmLatin(a) : a;
  };
  var fromBank = function fromBank(r) {
    return {
      t: EN ? r[1] : r[0],
      m: nodes(r[2]),
      a: EN ? r[4] : r[3],
      am: nodes(r[5]),
      marks: 2
    };
  };

  /* ═════════ الورقة ═════════ */
  var PKEY = 'kp-paper-' + (EN ? 'en' : 'ar');
  var TEMPLATES = [[t('اختبار قصير', 'Quiz'), {
    title: t('اختبار قصير في الرياضيات', 'Mathematics Quiz'),
    time: t('٢٠ دقيقة', '20 minutes'),
    note: t('أجب عن جميع الأسئلة الآتية:', 'Answer all of the following questions:')
  }], [t('اختبار شهري', 'Monthly test'), {
    title: t('الاختبار الشهري في الرياضيات', 'Monthly Mathematics Test'),
    time: t('٤٥ دقيقة', '45 minutes'),
    note: t('أجب عن جميع الأسئلة الآتية مبيّنًا خطوات الحل:', 'Answer all questions and show your work:')
  }], [t('اختبار نهاية الفصل', 'Term exam'), {
    title: t('اختبار نهاية الفصل في الرياضيات', 'End-of-Term Mathematics Exam'),
    time: t('ساعتان', '2 hours'),
    note: t('اقرأ كل سؤال جيدًا، ثم أجب مبيّنًا خطوات الحل:', 'Read each question carefully and show your work:')
  }], [t('ورقة عمل', 'Worksheet'), {
    title: t('ورقة عمل في الرياضيات', 'Mathematics Worksheet'),
    time: '',
    note: t('تعاون مع زملائك في حل ما يأتي:', 'Work with your classmates to solve the following:')
  }]];
  var _paper = load_(PKEY, null) || {
    head: _objectSpread({
      school: '',
      grade: ''
    }, TEMPLATES[0][1]),
    qs: []
  };
  var persist = function persist() {
    if (!save_(PKEY, _paper)) alert(t('امتلأت ذاكرة المتصفح، ولم تُحفظ الورقة.', 'Browser storage is full; the paper was not saved.'));
  };
  function render(ns, size) {
    var keep = root,
      z = $('size').value;
    root = ns;
    $('size').value = size || 28;
    try {
      var c = paint(document.createElement('canvas'), false, 0);
      return {
        src: c.toDataURL('image/png'),
        w: c.width / 3,
        h: c.height / 3
      };
    } finally {
      root = keep;
      $('size').value = z;
    }
  }
  var image = function image(src) {
    return new Promise(function (res, rej) {
      var i = new Image();
      i.onload = function () {
        return res({
          src: src,
          w: i.naturalWidth / 3,
          h: i.naturalHeight / 3
        });
      };
      i.onerror = rej;
      i.src = src;
    });
  };
  var marksText = function marksText(m) {
    return m ? t('(' + num(m) + ' علامات)', '(' + m + ' marks)').replace(t('(٢ علامات)', '(2 marks)'), t('(علامتان)', '(2 marks)')).replace(t('(١ علامات)', '(1 marks)'), t('(علامة واحدة)', '(1 mark)')) : '';
  };
  var total = function total() {
    return _paper.qs.reduce(function (s, q) {
      return s + (+q.marks || 0);
    }, 0);
  };
  var info = function info() {
    return [_paper.head.school && t('المدرسة: ', 'School: ') + _paper.head.school, t('الصف: ', 'Grade: ') + (_paper.head.grade || '........'), _paper.head.time && t('الزمن: ', 'Time: ') + _paper.head.time, total() && t('العلامة: ', 'Marks: ') + num(total())].filter(Boolean).join('     ');
  };
  var tableRows = function tableRows(tb) {
    return [tb.h].concat(_toConsumableArray([1, 2, 3, 4, 5].map(function (i) {
      return tb.h.map(function (_, j) {
        var _ref, _tb$d;
        return !j ? num(i) : (_ref = (_tb$d = tb.d[i + '_' + j]) !== null && _tb$d !== void 0 ? _tb$d : tb.v[j]) !== null && _ref !== void 0 ? _ref : '';
      });
    })));
  };

  /* ───── PDF عبر الطباعة ───── */
  function printPaper(_x2) {
    return _printPaper.apply(this, arguments);
  }
  function _printPaper() {
    _printPaper = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(answers) {
      var _$2;
      var img, box;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            if (_paper.qs.length) {
              _context9.n = 1;
              break;
            }
            return _context9.a(2, alert(t('أضف أسئلة إلى الورقة أولًا.', 'Add questions to the paper first.')));
          case 1:
            img = function img(o, cls) {
              return h('img', {
                src: o.src,
                class: cls,
                style: 'width:' + o.w + 'px;max-width:100%'
              });
            };
            box = h('div', {
              id: 'kp-print',
              dir: EN ? 'ltr' : 'rtl'
            }, h('h1', {}, _paper.head.title + (answers ? t(' — نموذج الإجابة', ' — Answer key') : '')), h('p', {
              class: 'kp-info'
            }, info()), h('p', {}, t('اسم الطالب: ........................................', 'Student name: ........................................')), h('p', {
              class: 'kp-note'
            }, _paper.head.note), _paper.qs.map(function (q, i) {
              return h('div', {
                class: 'kp-q'
              }, h('p', {}, h('b', {}, t('السؤال ', 'Question ') + num(i + 1) + ': '), q.t + ' ' + marksText(q.marks)), q.m ? img(render(q.m)) : null, q.u ? h('img', {
                src: q.u,
                style: 'max-width:100%;zoom:.34'
              }) : null, q.tb ? h('table', {}, tableRows(q.tb).map(function (r) {
                return h('tr', {}, r.map(function (c) {
                  return h('td', {}, c);
                }));
              })) : null, answers ? h('div', {
                class: 'kp-ans'
              }, h('b', {}, t('الإجابة: ', 'Answer: ')), q.a || '', q.am ? img(render(q.am)) : null, !q.a && !q.am ? '............' : null) : q.tb ? null : h('div', {
                class: 'kp-space'
              }));
            }), h('p', {
              class: 'kp-end'
            }, t('انتهت الأسئلة، مع تمنياتي لكم بالتوفيق', 'End of questions. Good luck!')));
            (_$2 = $('kp-print')) === null || _$2 === void 0 || _$2.remove();
            document.body.append(box);
            _context9.n = 2;
            return Promise.all(_toConsumableArray(box.querySelectorAll('img')).map(function (i) {
              return (i.decode ? i.decode() : Promise.resolve()).catch(function () {});
            }));
          case 2:
            document.body.classList.add('kp-printing');
            window.print();
          case 3:
            return _context9.a(2);
        }
      }, _callee9);
    }));
    return _printPaper.apply(this, arguments);
  }
  addEventListener('afterprint', function () {
    var _$;
    document.body.classList.remove('kp-printing');
    (_$ = $('kp-print')) === null || _$ === void 0 || _$.remove();
  });

  /* ───── Word ───── */
  var esc = function esc(s) {
    return String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  var R = function R(s) {
    var o = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return '<w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>' + (o.b ? '<w:b/><w:bCs/>' : '') + (o.color ? '<w:color w:val="' + o.color + '"/>' : '') + '<w:sz w:val="' + (o.sz || 26) + '"/><w:szCs w:val="' + (o.sz || 26) + '"/>' + (EN ? '' : '<w:rtl/>') + '</w:rPr><w:t xml:space="preserve">' + esc(s) + '</w:t></w:r>';
  };
  var Pp = function Pp(x, center) {
    return '<w:p><w:pPr>' + (EN ? '' : '<w:bidi/>') + (center ? '<w:jc w:val="center"/>' : '') + '</w:pPr>' + x + '</w:p>';
  };
  function body(_x3) {
    return _body.apply(this, arguments);
  }
  function _body() {
    _body = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(answers) {
      var media, x, drawing, math, _iterator3, _step3, _step3$value, i, _q, _t7, _t8, _t9, _t0;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            media = [];
            x = '';
            drawing = function drawing(o) {
              var n = media.push(o),
                k = Math.min(1, 600 / o.w),
                cx = Math.round(o.w * k * 9525),
                cy = Math.round(o.h * k * 9525);
              return '<w:r><w:drawing><wp:inline><wp:extent cx="' + cx + '" cy="' + cy + '"/><wp:docPr id="' + n + '" name="img' + n + '"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="' + n + '" name="img' + n + '.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rImg' + n + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
            };
            /* معادلة Word قابلة للتعديل، أو صورة إن احتوت رسمًا */
            math = function math(ns) {
              var keep = root;
              root = ns;
              try {
                return window.proExport.editable() ? proExport.paragraph() : Pp(drawing(render(ns)), true);
              } finally {
                root = keep;
              }
            };
            x += Pp(R(_paper.head.title + (answers ? t(' — نموذج الإجابة', ' — Answer key') : ''), {
              b: 1,
              sz: 34
            }), true) + Pp(R(info()), true) + Pp(R(t('اسم الطالب: ........................................', 'Student name: ........................................'))) + Pp(R(_paper.head.note, {
              b: 1
            }));
            _iterator3 = _createForOfIteratorHelper(_paper.qs.entries());
            _context0.p = 1;
            _iterator3.s();
          case 2:
            if ((_step3 = _iterator3.n()).done) {
              _context0.n = 6;
              break;
            }
            _step3$value = _slicedToArray(_step3.value, 2), i = _step3$value[0], _q = _step3$value[1];
            x += Pp(R(t('السؤال ', 'Question ') + num(i + 1) + ': ', {
              b: 1
            }) + R(_q.t + ' ' + marksText(_q.marks)));
            if (_q.m) x += math(_q.m);
            if (!_q.u) {
              _context0.n = 4;
              break;
            }
            _t7 = x;
            _t8 = Pp;
            _t9 = drawing;
            _context0.n = 3;
            return image(_q.u);
          case 3:
            x = _t7 += _t8(_t9(_context0.v), true);
          case 4:
            if (_q.tb) x += '<w:tbl><w:tblPr>' + (EN ? '' : '<w:bidiVisual/>') + '<w:tblW w:w="5000" w:type="pct"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (s) {
              return '<w:' + s + ' w:val="single" w:sz="4" w:color="888888"/>';
            }).join('') + '</w:tblBorders></w:tblPr>' + tableRows(_q.tb).map(function (r) {
              return '<w:tr>' + r.map(function (c) {
                return '<w:tc><w:tcPr/>' + Pp(R(c), true) + '</w:tc>';
              }).join('') + '</w:tr>';
            }).join('') + '</w:tbl>' + Pp('');
            if (answers) {
              x += Pp(R(t('الإجابة: ', 'Answer: '), {
                b: 1,
                color: 'B3261E'
              }) + R(_q.a || (_q.am ? '' : '............'), {
                color: 'B3261E'
              }));
              if (_q.am) x += math(_q.am);
            } else if (!_q.tb) x += Pp('') + Pp('') + Pp('');
          case 5:
            _context0.n = 2;
            break;
          case 6:
            _context0.n = 8;
            break;
          case 7:
            _context0.p = 7;
            _t0 = _context0.v;
            _iterator3.e(_t0);
          case 8:
            _context0.p = 8;
            _iterator3.f();
            return _context0.f(8);
          case 9:
            x += Pp(R(t('انتهت الأسئلة، مع تمنياتي لكم بالتوفيق', 'End of questions. Good luck!')), true);
            return _context0.a(2, {
              x: x,
              media: media
            });
        }
      }, _callee0, null, [[1, 7, 8, 9]]);
    }));
    return _body.apply(this, arguments);
  }
  var NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  var docXml = function docXml(x) {
    return '<w:document ' + NS + '><w:body>' + x + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1000" w:bottom="1000" w:left="1000" w:header="500" w:footer="500" w:gutter="0"/>' + (EN ? '' : '<w:bidi/>') + '</w:sectPr></w:body></w:document>';
  };
  var RELS = 'http://schemas.openxmlformats.org/package/2006/relationships',
    OD = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
  var rels = function rels(list) {
    return '<Relationships xmlns="' + RELS + '">' + list.map(function (_ref2) {
      var _ref3 = _slicedToArray(_ref2, 3),
        id = _ref3[0],
        type = _ref3[1],
        target = _ref3[2];
      return '<Relationship Id="' + id + '" Type="' + OD + type + '" Target="' + target + '"/>';
    }).join('') + '</Relationships>';
  };
  var b64bytes = function b64bytes(src) {
    return Uint8Array.from(atob(src.split(',')[1]), function (c) {
      return c.charCodeAt(0);
    });
  };
  /* ملف ZIP بلا ضغط */
  function zip(files) {
    var T = new Uint32Array(256).map(function (_, n) {
      for (var k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1;
      return n >>> 0;
    });
    var crc = function crc(b) {
      var c = ~0;
      var _iterator = _createForOfIteratorHelper(b),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var v = _step.value;
          c = T[(c ^ v) & 255] ^ c >>> 8;
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return ~c >>> 0;
    };
    var le = function le() {
      var a = [];
      for (var _len2 = arguments.length, f = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        f[_key2] = arguments[_key2];
      }
      f.forEach(function (_ref4) {
        var _ref5 = _slicedToArray(_ref4, 2),
          v = _ref5[0],
          n = _ref5[1];
        for (var i = 0; i < n; i++) a.push(v >>> 8 * i & 255);
      });
      return new Uint8Array(a);
    };
    var out = [],
      dir = [];
    var off = 0;
    var _iterator2 = _createForOfIteratorHelper(files),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var _step2$value = _slicedToArray(_step2.value, 2),
          name = _step2$value[0],
          data = _step2$value[1];
        var n = utf8(name),
          d = typeof data === 'string' ? utf8(data) : data,
          c = crc(d);
        var common = [[20, 2], [0x800, 2], [0, 2], [0, 2], [33, 2], [c, 4], [d.length, 4], [d.length, 4], [n.length, 2], [0, 2]];
        out.push(le.apply(void 0, [[0x04034b50, 4]].concat(common)), n, d);
        dir.push(le.apply(void 0, [[0x02014b50, 4], [20, 2]].concat(common, [[0, 2], [0, 2], [0, 2], [0, 4], [off, 4]])), n);
        off += 30 + n.length + d.length;
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    var size = dir.reduce(function (s, a) {
      return s + a.length;
    }, 0);
    return new Blob([].concat(_toConsumableArray(out), _toConsumableArray(dir), [le([0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [off, 4], [0, 2])]), {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }
  function docx(_x4) {
    return _docx.apply(this, arguments);
  }
  function _docx() {
    _docx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(answers) {
      var _yield$body, x, media;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.n) {
          case 0:
            _context1.n = 1;
            return body(answers);
          case 1:
            _yield$body = _context1.v;
            x = _yield$body.x;
            media = _yield$body.media;
            return _context1.a(2, zip([['[Content_Types].xml', '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'], ['_rels/.rels', rels([['rId1', 'officeDocument', 'word/document.xml']])], ['word/document.xml', docXml(x)], ['word/_rels/document.xml.rels', rels(media.map(function (_, i) {
              return ['rImg' + (i + 1), 'image', 'media/img' + (i + 1) + '.png'];
            }))]].concat(_toConsumableArray(media.map(function (m, i) {
              return ['word/media/img' + (i + 1) + '.png', b64bytes(m.src)];
            })))));
        }
      }, _callee1);
    }));
    return _docx.apply(this, arguments);
  }
  function download(blob, name) {
    var a = h('a', {
      href: URL.createObjectURL(blob),
      download: name
    });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(function () {
      return URL.revokeObjectURL(a.href);
    }, 4000);
  }
  function saveDocx(_x5) {
    return _saveDocx.apply(this, arguments);
  }
  function _saveDocx() {
    _saveDocx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(answers) {
      var _t1, _t10;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            if (_paper.qs.length) {
              _context10.n = 1;
              break;
            }
            return _context10.a(2, alert(t('أضف أسئلة إلى الورقة أولًا.', 'Add questions to the paper first.')));
          case 1:
            _context10.p = 1;
            _t1 = download;
            _context10.n = 2;
            return docx(answers);
          case 2:
            _t1(_context10.v, (answers ? t('نموذج الإجابة', 'answer-key') : t('ورقة', 'paper')) + '.docx');
            _context10.n = 4;
            break;
          case 3:
            _context10.p = 3;
            _t10 = _context10.v;
            alert(t('تعذّر إنشاء ملف Word.', 'Could not create the Word file.'));
          case 4:
            return _context10.a(2);
        }
      }, _callee10, null, [[1, 3]]);
    }));
    return _saveDocx.apply(this, arguments);
  }
  var inWord = function inWord() {
    return $('word-insert') && $('word-insert').style.display !== 'none';
  };
  function insertWord(_x6) {
    return _insertWord.apply(this, arguments);
  }
  function _insertWord() {
    _insertWord = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(answers) {
      var _yield$body2, x, _media, part, rt, pkg, _t11;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            if (_paper.qs.length) {
              _context12.n = 1;
              break;
            }
            return _context12.a(2, alert(t('أضف أسئلة إلى الورقة أولًا.', 'Add questions to the paper first.')));
          case 1:
            _context12.p = 1;
            _context12.n = 2;
            return body(answers);
          case 2:
            _yield$body2 = _context12.v;
            x = _yield$body2.x;
            _media = _yield$body2.media;
            part = function part(n, type, data, bin) {
              return '<pkg:part pkg:name="' + n + '" pkg:contentType="' + type + '"' + (bin ? ' pkg:compression="store"' : '') + '><pkg:' + (bin ? 'binaryData' : 'xmlData') + '>' + data + '</pkg:' + (bin ? 'binaryData' : 'xmlData') + '></pkg:part>';
            };
            rt = 'application/vnd.openxmlformats-package.relationships+xml';
            pkg = '<pkg:package xmlns:pkg="http://schemas.microsoft.com/office/2006/xmlPackage">' + part('/_rels/.rels', rt, rels([['rId1', 'officeDocument', 'word/document.xml']])) + part('/word/_rels/document.xml.rels', rt, rels(_media.map(function (_, i) {
              return ['rImg' + (i + 1), 'image', 'media/img' + (i + 1) + '.png'];
            }))) + part('/word/document.xml', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml', docXml(x)) + _media.map(function (m, i) {
              return part('/word/media/img' + (i + 1) + '.png', 'image/png', m.src.split(',')[1], true);
            }).join('') + '</pkg:package>';
            _context12.n = 3;
            return Word.run(/*#__PURE__*/function () {
              var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(ctx) {
                return _regenerator().w(function (_context11) {
                  while (1) switch (_context11.n) {
                    case 0:
                      ctx.document.getSelection().insertOoxml(pkg, Word.InsertLocation.replace);
                      _context11.n = 1;
                      return ctx.sync();
                    case 1:
                      return _context11.a(2);
                  }
                }, _callee11);
              }));
              return function (_x1) {
                return _ref17.apply(this, arguments);
              };
            }());
          case 3:
            close();
            say(t('أُدرجت الورقة في مستند Word.', 'Paper inserted into the Word document.'));
            _context12.n = 5;
            break;
          case 4:
            _context12.p = 4;
            _t11 = _context12.v;
            alert(t('تعذّر الإدراج في Word.', 'Could not insert into Word.'));
          case 5:
            return _context12.a(2);
        }
      }, _callee12, null, [[1, 4]]);
    }));
    return _insertWord.apply(this, arguments);
  }
  /* ═════════ مكتبة برو (IndexedDB) ═════════ */
  var dbp;
  var db = function db() {
    return dbp || (dbp = new Promise(function (res, rej) {
      var r = indexedDB.open('khattat-pro', 1);
      r.onupgradeneeded = function () {
        return r.result.createObjectStore('lib', {
          keyPath: 'id',
          autoIncrement: true
        });
      };
      r.onsuccess = function () {
        return res(r.result);
      };
      r.onerror = function () {
        return rej(r.error);
      };
    }));
  };
  var tx = /*#__PURE__*/function () {
    var _tx = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(mode, fn) {
      var d;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return db();
          case 1:
            d = _context.v;
            return _context.a(2, new Promise(function (res, rej) {
              var x = d.transaction('lib', mode),
                q = fn(x.objectStore('lib'));
              x.oncomplete = function () {
                return res(q && q.result);
              };
              x.onerror = x.onabort = function () {
                return rej(x.error);
              };
            }));
        }
      }, _callee);
    }));
    function tx(_x7, _x8) {
      return _tx.apply(this, arguments);
    }
    return tx;
  }();
  var _validEq = function validEq(a) {
    return Array.isArray(a) && a.every(function (n) {
      return n && typeof n.t === 'string' && (n.s === undefined || Array.isArray(n.s) && n.s.every(_validEq));
    });
  };

  /* ═════════ الواجهة ═════════ */
  document.head.insertAdjacentHTML('beforeend', "<style>\n#kp-open{display:block;width:100%;margin:0 0 10px;min-height:48px;font:700 1.1rem Tajawal,\"Segoe UI\",sans-serif;background:linear-gradient(#e0c184,#c9a86a)!important;color:#0d2745!important;border:1px solid #9a7c42!important}\n#kp-root{position:fixed;inset:0;z-index:100;background:#0d3b66b3;display:flex;align-items:center;justify-content:center;padding:8px;font-family:Tajawal,\"Segoe UI\",Tahoma,sans-serif}\n#kp-root[hidden]{display:none}\n#kp-root .kp-card{background:#fff;color:#14243a;border-radius:18px;width:min(760px,100%);max-height:96vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px #0006}\n#kp-root header{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px;background:#0d3b66;color:#fff;border-bottom:4px solid #c9a86a}\n#kp-root header h2{margin:0;font-size:1.3rem}\n#kp-root nav{display:flex;gap:6px;overflow-x:auto;padding:8px;background:#eef2f8;flex:none}\n#kp-root main{overflow:auto;padding:14px;margin:0;max-width:none!important;width:auto;box-sizing:border-box;overscroll-behavior:contain}\n#kp-root button{min-height:42px;padding:2px 14px;font-size:1rem;white-space:nowrap}\n#kp-root nav button[aria-selected=true]{background:#0d3b66;color:#fff}\n#kp-root .kp-gold{background:#c9a86a;font-weight:700}#kp-root .kp-go{background:#0f766e;color:#fff}\n#kp-root label{display:flex;flex-direction:column;gap:3px;font-weight:700;color:#0d3b66;flex:1 1 200px}\n#kp-root input,#kp-root select,#kp-root textarea{font:inherit;font-size:16px;padding:8px;border:2px solid #c5d2e3;border-radius:10px;background:#fff;color:#14243a;min-width:0;box-sizing:border-box}\n#kp-root .kp-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0;align-items:flex-end}\n#kp-root .kp-item{border:1px solid #d5dfeb;border-radius:12px;padding:10px;margin:8px 0}#kp-root .kp-item img{max-width:100%;display:block;background:#fff}\n#kp-root .kp-prices{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}\n#kp-root .kp-price{border:2px solid #c9a86a;border-radius:14px;padding:12px;text-align:center}#kp-root .kp-price b{display:block;font-size:1.7rem;color:#0d3b66}\n#kp-print{display:none}\n@media print{\n body.kp-printing>*:not(#kp-print){display:none!important}\n body.kp-printing{background:#fff!important;color:#000!important}\n body.kp-printing #kp-print{display:block;font-family:Amiri,serif;font-size:13pt;line-height:1.7}\n #kp-print h1{text-align:center;font-size:18pt;margin:0 0 6pt}#kp-print .kp-info{white-space:pre-wrap;text-align:center;border-bottom:2px solid #000;padding-bottom:6pt}\n #kp-print .kp-q{break-inside:avoid;margin:10pt 0}#kp-print img{display:block;margin:4pt 0}#kp-print .kp-space{height:60pt}\n #kp-print .kp-ans{color:#a00}#kp-print table{width:100%;border-collapse:collapse;text-align:center}#kp-print td{border:1px solid #555;padding:3pt}\n #kp-print .kp-end{text-align:center}#kp-print .kp-note{font-weight:700}\n}\n@page{margin:14mm}\n</style>");
  var card = h('div', {
      class: 'kp-card',
      role: 'dialog',
      'aria-modal': 'true'
    }),
    ov = h('div', {
      id: 'kp-root',
      class: 'no',
      dir: EN ? 'ltr' : 'rtl',
      lang: EN ? 'en' : 'ar'
    }, card);
  ov.hidden = true;
  document.body.append(ov);
  ['keydown', 'click', 'pointerdown'].forEach(function (ev) {
    return ov.addEventListener(ev, function (e) {
      e.stopPropagation();
      if (ev === 'keydown' && e.key === 'Escape') close();
      if (ev === 'click' && e.target === ov) close();
    });
  });
  function close() {
    ov.hidden = true;
    document.documentElement.style.overflow = '';
  }
  var show = function show() {
    ov.hidden = false;
    document.documentElement.style.overflow = 'hidden';
  };
  var openBtn = h('button', {
    type: 'button',
    id: 'kp-open',
    class: 'no',
    on: {
      onclick: function onclick() {
        return panel('about');
      }
    }
  }, t('★ خطّاط برو', '★ Math Writer Pro'));
  openBtn.dataset.ar = openBtn.textContent;
  document.querySelector('main h1').after(openBtn);
  var FEATURES = [t('قوالب اختبارات وأوراق عمل جاهزة للطباعة', 'Ready-to-print exam and worksheet templates'), t('بنك أسئلة حسب الصف والدرس مع نموذج الإجابة', 'Question bank by grade and lesson, with answer key'), t('تصدير PDF وملف Word بمعادلات قابلة للتعديل', 'PDF export and Word files with editable equations'), t('مكتبة معادلات أكبر بمجلدات وبحث ونسخة احتياطية', 'A larger equation library with folders, search and backup')];
  var featureList = function featureList() {
    return h('ul', {}, FEATURES.map(function (f) {
      return h('li', {
        style: 'background:none;padding:2px;margin:2px 0'
      }, f);
    }));
  };
  var prices = function prices() {
    return h('div', {
      class: 'kp-prices'
    }, [[PLAN.t, 99], [PLAN.s, 499]].map(function (_ref6) {
      var _ref7 = _slicedToArray(_ref6, 2),
        n = _ref7[0],
        p = _ref7[1];
      return h('div', {
        class: 'kp-price'
      }, n, h('b', {}, num(p) + t(' شيكل', ' ILS')), t('سنويًا', 'per year'));
    }));
  };
  function contact() {
    var msg = t('مرحبًا، أرغب في شراء «خطّاط برو».', 'Hello, I would like to buy Math Writer Pro.');
    var url = CONFIG.WHATSAPP ? 'https://wa.me/' + CONFIG.WHATSAPP + '?text=' + encodeURIComponent(msg) : CONFIG.EMAIL ? 'mailto:' + CONFIG.EMAIL + '?subject=' + encodeURIComponent(msg) : CONFIG.FALLBACK_CONTACT;
    window.open(url, '_blank', 'noopener');
  }
  function head(title) {
    return h('header', {}, h('h2', {}, title), button('✕ ' + t('إغلاق', 'Close'), close));
  }
  function upsell() {
    show();
    card.replaceChildren(head(t('★ هذه ميزة في خطّاط برو', '★ This is a Pro feature')), h('main', {}, featureList(), prices(), h('div', {
      class: 'kp-row'
    }, button(t('تفعيل بكود', 'Activate with a code'), function () {
      return panel('activate');
    }, 'kp-go'), button(t('تواصل للشراء', 'Contact to buy'), contact, 'kp-gold'), button(t('لاحقًا', 'Later'), close))));
  }
  var TABS = [['about', t('الميزات والأسعار', 'Features and prices')], ['paper', t('الاختبارات والأوراق', 'Exams and worksheets')], ['bank', t('بنك الأسئلة', 'Question bank')], ['lib', t('مكتبة برو', 'Pro library')], ['activate', t('التفعيل', 'Activation')]];
  var current = 'about';
  function panel(_x9) {
    return _panel.apply(this, arguments);
  }
  function _panel() {
    _panel = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(id) {
      var gated, main;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.n) {
          case 0:
            _context13.n = 1;
            return refresh();
          case 1:
            gated = id === 'paper' || id === 'bank' || id === 'lib' && !(lic && lic.err === 'expired');
            if (!(gated && !active())) {
              _context13.n = 2;
              break;
            }
            return _context13.a(2, upsell());
          case 2:
            current = id;
            show();
            main = h('main', {});
            card.replaceChildren(head(t('★ خطّاط برو', '★ Math Writer Pro') + (active() && lic.test ? t(' (تجريبي)', ' (test)') : '')), h('nav', {}, TABS.map(function (_ref18) {
              var _ref19 = _slicedToArray(_ref18, 2),
                k = _ref19[0],
                n = _ref19[1];
              var b = button(n, function () {
                return panel(k);
              });
              b.setAttribute('aria-selected', k === id);
              return b;
            })), main);
            _context13.n = 3;
            return VIEW[id](main);
          case 3:
            return _context13.a(2);
        }
      }, _callee13);
    }));
    return _panel.apply(this, arguments);
  }
  var field = function field(label, value, on, tag) {
    var i = h(tag || 'input', {});
    i.value = value;
    i.oninput = function () {
      return on(i.value);
    };
    return h('label', {}, label, i);
  };
  var select = function select(label, options, value, on) {
    var s = h('select', {}, options.map(function (_ref8) {
      var _ref9 = _slicedToArray(_ref8, 2),
        v = _ref9[0],
        n = _ref9[1];
      return h('option', {
        value: v
      }, n);
    }));
    s.value = value;
    s.onchange = function () {
      return on(s.value);
    };
    return h('label', {}, label, s);
  };
  var eqImg = function eqImg(ns) {
    var r = render(ns, 24);
    return h('img', {
      src: r.src,
      alt: t('المعادلة', 'Equation'),
      style: 'width:' + r.w + 'px'
    });
  };
  var pick = {
    g: '5',
    l: null
  };
  /* ═════════ فاحص الورقة وجدول المواصفات ═════════ */
  var LEVELS = [t('معرفة وتذكّر', 'Knowledge'), t('فهم واستيعاب', 'Understanding'), t('تطبيق', 'Application'), t('مهارات عليا', 'Higher order')];
  var latin = function (v) {
    return parseInt(String(v || '').replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; }), 10) || 0;
  };
  var qName = function (i) { return t('السؤال ', 'Question ') + num(i + 1); };
  var unbalanced = function (s) {
    /* ترقيم مثل «١)» أو «أ)» ليس قوسًا ناقصًا */
    var x = String(s || '').replace(/(^|\s)[0-9٠-٩ء-يa-zA-Z]\)/g, '$1');
    return [['(', ')'], ['[', ']'], ['{', '}']].some(function (b) { return x.split(b[0]).length !== x.split(b[1]).length; });
  };
  var emptySlot = function (row) {
    return (row || []).some(function (n) {
      var s = n.s || [], need = n.t === 'frac' ? [0, 1] : n.t === 'sqrt' || n.t === 'sup' || n.t === 'sub' ? [0] : [];
      return need.some(function (k) { return !s[k] || !s[k].length; }) || s.some(emptySlot);
    });
  };
  var checkPaper = function () {
    var out = [], seen = {};
    if (!_paper.qs.length) return [t('الورقة فارغة.', 'The paper is empty.')];
    _paper.qs.forEach(function (q, i) {
      var say_ = function (ar, en) { out.push(qName(i) + ': ' + t(ar, en)); };
      var text = String(q.t || '').trim();
      if (!text && !q.m && !q.u && !q.tb) say_('فارغ.', 'is empty.');
      if (text.indexOf('اكتب نص السؤال هنا') > -1) say_('لم يُكتب نصّه بعد.', 'text has not been written.');
      if (unbalanced(text) || unbalanced(q.a)) say_('فيه قوس غير مغلق.', 'has an unmatched bracket.');
      if (emptySlot(q.m) || emptySlot(q.am)) say_('في معادلته خانة فارغة.', 'equation has an empty box.');
      if (!(+q.marks)) say_('بلا علامة.', 'has no mark.');
      if (!String(q.a || '').trim() && !q.am) say_('بلا إجابة في نموذج الإجابة.', 'has no answer.');
      var key = JSON.stringify([text, q.m || null, q.u || null, q.tb || null]);
      if (seen[key]) say_('مكرر، يطابق ' + seen[key] + '.', 'repeats ' + seen[key] + '.');
      else seen[key] = qName(i);
    });
    var full = latin(_paper.head.full);
    if (full && full !== total()) out.push(t('مجموع علامات الأسئلة ' + num(total()) + '، والعلامة الكلية ' + num(full) + '.', 'Question marks add to ' + total() + ', but the full mark is ' + full + '.'));
    return out;
  };
  /* الصفوف: الدروس، الأعمدة: مستويات الأهداف؛ كل خلية مجموع العلامات (وعدد الأسئلة) */
  var specRows = function () {
    var names = [], cells = {};
    var add = function (r, c, m) {
      var k = r + '|' + c, x = cells[k] || (cells[k] = { n: 0, m: 0 });
      x.n++; x.m += m;
    };
    _paper.qs.forEach(function (q) {
      var les = String(q.les || '').trim() || t('غير محدد', 'Unspecified');
      var r = names.indexOf(les);
      if (r < 0) r = names.push(les) - 1;
      var c = q.lvl === undefined || q.lvl === '' ? LEVELS.length : +q.lvl, m = +q.marks || 0;
      add(r, c, m); add(r, 'all', m); add('all', c, m); add('all', 'all', m);
    });
    var cols = LEVELS.map(function (_, i) { return i; });
    if (cells['all|' + LEVELS.length]) cols.push(LEVELS.length);
    var cell = function (r, c) {
      var x = cells[r + '|' + c];
      return x ? num(x.m) + ' (' + num(x.n) + ')' : '—';
    };
    var sum = total();
    var pct = function (r, c) {
      var x = cells[r + '|' + c];
      return sum ? num(Math.round((x ? x.m : 0) * 100 / sum)) + (EN ? '%' : '٪') : '—';
    };
    var rows = [[t('الدرس', 'Lesson')].concat(cols.map(function (c) { return c < LEVELS.length ? LEVELS[c] : t('غير محدد', 'Unspecified'); }), t('المجموع', 'Total'), t('الوزن', 'Weight'))];
    names.forEach(function (n, r) {
      rows.push([n].concat(cols.map(function (c) { return cell(r, c); }), cell(r, 'all'), pct(r, 'all')));
    });
    rows.push([t('المجموع', 'Total')].concat(cols.map(function (c) { return cell('all', c); }), cell('all', 'all'), pct('all', 'all')));
    rows.push([t('الوزن', 'Weight')].concat(cols.map(function (c) { return pct('all', c); }), pct('all', 'all'), ''));
    return rows;
  };
  var specTitle = function () { return t('جدول المواصفات', 'Table of specifications') + ' — ' + _paper.head.title; };
  var specNote = t('في كل خانة: العلامة (وعدد الأسئلة بين قوسين).', 'Each cell: marks (number of questions).');
  var specTable = function () {
    return h('table', { style: 'width:100%;border-collapse:collapse;font-size:12px' }, specRows().map(function (r) {
      return h('tr', {}, r.map(function (c) { return h('td', { style: 'border:1px solid #888;padding:3px 2px;text-align:center' }, c); }));
    }));
  };
  var specXml = function () {
    return Pp(R(specTitle(), { b: 1, sz: 32 }), true) + Pp(R(info()), true) + '<w:tbl><w:tblPr>' + (EN ? '' : '<w:bidiVisual/>') + '<w:tblW w:w="5000" w:type="pct"/><w:tblBorders>' + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(function (s) {
      return '<w:' + s + ' w:val="single" w:sz="4" w:color="888888"/>';
    }).join('') + '</w:tblBorders></w:tblPr>' + specRows().map(function (r, i) {
      return '<w:tr>' + r.map(function (c) { return '<w:tc><w:tcPr/>' + Pp(R(c, { b: i ? 0 : 1, sz: 22 }), true) + '</w:tc>'; }).join('') + '</w:tr>';
    }).join('') + '</w:tbl>' + Pp(R(specNote, { sz: 20 }));
  };
  var specPrint = function () {
    var old = $('kp-print');
    if (old) old.parentNode.removeChild(old);
    document.body.appendChild(h('div', { id: 'kp-print', dir: EN ? 'ltr' : 'rtl' }, h('h1', {}, specTitle()), h('p', { class: 'kp-info' }, info()), specTable(), h('p', {}, specNote)));
    document.body.classList.add('kp-printing');
    window.print();
  };
  var specDocx = function () {
    download(zip([['[Content_Types].xml', '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'], ['_rels/.rels', rels([['rId1', 'officeDocument', 'word/document.xml']])], ['word/document.xml', docXml(specXml())]]), t('جدول المواصفات', 'specification-table') + '.docx');
  };
  var specInsert = function () {
    var part = function (n, type, data) {
      return '<pkg:part pkg:name="' + n + '" pkg:contentType="' + type + '"><pkg:xmlData>' + data + '</pkg:xmlData></pkg:part>';
    };
    var pkg = '<pkg:package xmlns:pkg="http://schemas.microsoft.com/office/2006/xmlPackage">' + part('/_rels/.rels', 'application/vnd.openxmlformats-package.relationships+xml', rels([['rId1', 'officeDocument', 'word/document.xml']])) + part('/word/document.xml', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml', docXml(specXml())) + '</pkg:package>';
    var fail = function () { alert(t('تعذّر الإدراج في Word.', 'Could not insert into Word.')); };
    Word.run(function (ctx) {
      ctx.document.getSelection().insertOoxml(pkg, Word.InsertLocation.replace);
      return ctx.sync();
    }).then(function () {
      close();
      say(t('أُدرج جدول المواصفات في Word.', 'Specification table inserted into Word.'));
    }, fail);
  };
  var tools_ = function () {
    var box = h('div', { 'aria-live': 'polite' });
    var clear = function () { while (box.firstChild) box.removeChild(box.firstChild); };
    return h('div', {}, h('div', { class: 'kp-row' }, button(t('فحص الورقة', 'Check the paper'), function () {
      var found = checkPaper();
      clear();
      box.appendChild(found.length ? h('ul', {}, found.map(function (x) { return h('li', {}, x); })) : h('p', {}, t('✓ لم أجد ملاحظات.', '✓ No problems found.')));
    }, 'kp-gold'), button(t('جدول المواصفات', 'Specification table'), function () {
      clear();
      if (!_paper.qs.length) return box.appendChild(h('p', {}, t('أضف أسئلة إلى الورقة أولًا.', 'Add questions to the paper first.')));
      box.appendChild(h('div', { style: 'overflow-x:auto' }, specTable()));
      box.appendChild(h('p', {}, specNote));
      box.appendChild(h('div', { class: 'kp-row' }, inWord() ? [button(t('إدراج الجدول في Word', 'Insert table into Word'), specInsert, 'kp-go')] : [button(t('طباعة الجدول', 'Print table'), specPrint, 'kp-go'), button(t('الجدول ملف Word', 'Table as Word file'), specDocx)]));
    }, 'kp-gold')), box);
  };
  var VIEW = {
    about: function about(m) {
      m.append(active() ? h('p', {}, t('اشتراكك مفعّل: ', 'Your subscription is active: ') + PLAN[lic.plan] + t('، حتى ', ', until ') + date(lic.exp)) : h('p', {}, t('الكتابة والرموز والقوالب والنسخ وورقة العمل تبقى مجانية كما هي. وتضيف نسخة برو:', 'Writing, symbols, templates, copying and the worksheet stay free. Pro adds:')), featureList(), prices(), h('div', {
        class: 'kp-row'
      }, button(t('تواصل للشراء', 'Contact to buy'), contact, 'kp-gold'), button(t('تفعيل بكود', 'Activate with a code'), function () {
        return panel('activate');
      }, 'kp-go')));
    },
    activate: function activate(m) {
      var code = h('textarea', {
          rows: 4,
          dir: 'ltr',
          placeholder: 'KM1....',
          spellcheck: 'false',
          'aria-label': t('كود الترخيص', 'License code')
        }),
        out = h('p', {
          'aria-live': 'polite'
        });
      if (lic) out.textContent = lic.err ? ERR[lic.err] || '' : t('مفعّل: ', 'Active: ') + PLAN[lic.plan] + t('، ينتهي في ', ', expires ') + date(lic.exp);
      m.append(h('label', {}, t('أدخل كود الترخيص', 'Enter your license code'), code), h('div', {
        class: 'kp-row'
      }, button(t('تفعيل', 'Activate'), /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var r;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return verify(code.value);
            case 1:
              r = _context2.v;
              if (!r.err) {
                _context2.n = 2;
                break;
              }
              out.textContent = ERR[r.err];
              return _context2.a(2);
            case 2:
              save_('khattat_pro', code.value.replace(/\s+/g, ''));
              save_('khattat_seen', today());
              _context2.n = 3;
              return panel('about');
            case 3:
              return _context2.a(2);
          }
        }, _callee2);
      })), 'kp-go'), button(t('تواصل للشراء', 'Contact to buy'), contact, 'kp-gold'), lic ? button(t('إزالة الكود من هذا الجهاز', 'Remove code from this device'), function () {
        if (!confirm(t('هل تريد إزالة الكود؟', 'Remove the code?'))) return;
        try {
          localStorage.removeItem('khattat_pro');
        } catch (e) {}
        panel('activate');
      }) : null), out, h('p', {}, t('يُحفظ الكود على هذا الجهاز فقط. احتفظ بنسخة منه.', 'The code is stored only on this device. Keep a copy of it.')));
    },
    paper: function paper(m) {
      var list = h('div');
      var _draw_ = function draw_() {
        return _callSpread(list.replaceChildren, list, _toConsumableArray(_paper.qs.map(function (q, i) {
          return h('div', {
            class: 'kp-item'
          }, h('div', {
            class: 'kp-row'
          }, field(t('السؤال ', 'Question ') + num(i + 1), q.t, function (v) {
            q.t = v;
            persist();
          }, 'textarea')), q.m ? eqImg(q.m) : null, q.u ? h('img', {
            src: q.u,
            style: 'zoom:.34'
          }) : null, q.tb ? h('p', {}, t('(يتضمن جدولًا)', '(includes a table)')) : null, q.am ? h('div', {}, t('معادلة الإجابة:', 'Answer equation:'), eqImg(q.am)) : null, h('div', {
            class: 'kp-row'
          }, field(t('الإجابة', 'Answer'), q.a || '', function (v) {
            q.a = v;
            persist();
          }), field(t('الدرس', 'Lesson'), q.les || '', function (v) {
            q.les = v;
            persist();
          }), select(t('مستوى الهدف', 'Objective level'), [['', '—']].concat(LEVELS.map(function (n, k) {
            return [String(k), n];
          })), q.lvl || '', function (v) {
            q.lvl = v;
            persist();
          }), field(t('العلامة', 'Marks'), q.marks || '', function (v) {
            q.marks = Math.max(0, parseInt(v.replace(/[٠-٩]/g, function (d) {
              return d.charCodeAt(0) - 1632;
            })) || 0);
            persist();
          }), button('↑', function () {
            if (i) {
              var _ref1 = [q, _paper.qs[i - 1]];
              _paper.qs[i - 1] = _ref1[0];
              _paper.qs[i] = _ref1[1];
              persist();
              _draw_();
            }
          }), button(t('حذف', 'Delete'), function () {
            _paper.qs.splice(i, 1);
            persist();
            _draw_();
          })));
        })).concat([_paper.qs.length ? null : h('p', {}, t('الورقة فارغة. أضف أسئلة من البنك أو من ورقة العمل.', 'The paper is empty. Add questions from the bank or the worksheet.'))]).filter(Boolean));
      };
      var hd = _paper.head,
        f = function f(k, l) {
          return field(l, hd[k], function (v) {
            hd[k] = v;
            persist();
          });
        };
      m.append(h('div', {
        class: 'kp-row'
      }, TEMPLATES.map(function (_ref10) {
        var _ref11 = _slicedToArray(_ref10, 2),
          n = _ref11[0],
          v = _ref11[1];
        return button(n, function () {
          Object.assign(hd, v);
          persist();
          panel('paper');
        }, hd.title === v.title ? 'kp-gold' : '');
      })), h('div', {
        class: 'kp-row'
      }, f('title', t('العنوان', 'Title')), f('school', t('المدرسة', 'School')), f('grade', t('الصف', 'Grade')), f('time', t('الزمن', 'Time')), f('note', t('التعليمات', 'Instructions')), f('full', t('العلامة الكلية', 'Full mark'))), h('div', {
        class: 'kp-row'
      }, button(t('إضافة من البنك', 'Add from bank'), function () {
        return panel('bank');
      }, 'kp-go'), button(t('استيراد ورقة العمل', 'Import worksheet'), function () {
        if (!items.length) return alert(t('ورقة العمل فارغة.', 'The worksheet is empty.'));
        items.forEach(function (it) {
          return _paper.qs.push({
            t: it.q,
            u: it.u || '',
            tb: it.tb ? clone(it.tb) : null,
            a: it.a && !/\.{4}/.test(it.a) ? it.a : '',
            marks: 2
          });
        });
        persist();
        _draw_();
      }), button(t('إفراغ الأسئلة', 'Clear questions'), function () {
        if (confirm(t('هل تريد حذف جميع أسئلة هذه الورقة؟', 'Delete all questions in this paper?'))) {
          _paper.qs = [];
          persist();
          _draw_();
        }
      })), list, tools_(), h('div', {
        class: 'kp-row'
      }, inWord() ? [button(t('إدراج الورقة في Word', 'Insert paper into Word'), function () {
        return insertWord(false);
      }, 'kp-go'), button(t('إدراج نموذج الإجابة', 'Insert answer key'), function () {
        return insertWord(true);
      })] : [button(t('PDF / طباعة', 'PDF / Print'), function () {
        return printPaper(false);
      }, 'kp-go'), button(t('PDF نموذج الإجابة', 'Answer key PDF'), function () {
        return printPaper(true);
      }), button(t('ملف Word', 'Word file'), function () {
        return saveDocx(false);
      }, 'kp-go'), button(t('Word نموذج الإجابة', 'Answer key Word'), function () {
        return saveDocx(true);
      })]), inWord() ? null : h('p', {}, t('لحفظ PDF: اختر «حفظ بتنسيق PDF» من نافذة الطباعة.', 'For PDF: choose “Save as PDF” in the print window.')));
      _draw_();
    },
    bank: function bank(m) {
      var mine = load_('kp-mybank', []);
      var groups = _toConsumableArray(BANK.map(function (_ref12) {
        var _ref13 = _slicedToArray(_ref12, 3),
          g = _ref13[0],
          n = _ref13[1],
          qs = _ref13[2];
        return {
          g: g,
          l: n[EN ? 1 : 0],
          qs: qs.map(fromBank)
        };
      }));
      mine.forEach(function (q, i) {
        if (q.lang !== (EN ? 'en' : 'ar')) return;
        var x = groups.find(function (y) {
          return y.g === q.g && y.l === q.l;
        });
        if (!x) groups.push(x = {
          g: q.g,
          l: q.l,
          qs: []
        });
        x.qs.push(_objectSpread(_objectSpread({}, q.q), {}, {
          mine: i
        }));
      });
      var grades = _toConsumableArray(new Set(groups.map(function (x) {
        return x.g;
      }))).sort(function (a, b) {
        return a - b;
      });
      if (!grades.includes(pick.g)) pick.g = grades[0];
      var lessons = groups.filter(function (x) {
        return x.g === pick.g;
      });
      var cur = lessons.find(function (x) {
        return x.l === pick.l;
      }) || lessons[0];
      pick.l = cur.l;
      var count = h('p', {
        'aria-live': 'polite'
      });
      var upd = function upd() {
        return count.textContent = t('في الورقة الآن: ', 'In the paper now: ') + num(_paper.qs.length);
      };
      upd();
      var add = function add(q) {
        var c = clone(q);
        delete c.mine;
        _paper.qs.push(c);
        persist();
        upd();
      };
      _callSpread(m.append, m, [h('div', {
        class: 'kp-row'
      }, select(t('الصف', 'Grade'), grades.map(function (g) {
        return [g, num(g)];
      }), pick.g, function (v) {
        pick = {
          g: v,
          l: null
        };
        panel('bank');
      }), select(t('الدرس', 'Lesson'), lessons.map(function (x) {
        return [x.l, x.l];
      }), pick.l, function (v) {
        pick.l = v;
        panel('bank');
      })), h('div', {
        class: 'kp-row'
      }, button(t('أضف كل أسئلة الدرس', 'Add the whole lesson'), function () {
        return cur.qs.forEach(add);
      }, 'kp-go'), button(t('افتح الورقة', 'Open the paper'), function () {
        return panel('paper');
      }, 'kp-gold')), count].concat(_toConsumableArray(cur.qs.map(function (q) {
        return h('div', {
          class: 'kp-item'
        }, h('p', {}, q.t), q.m ? eqImg(q.m) : null, h('details', {}, h('summary', {}, t('الإجابة', 'Answer')), q.a ? h('p', {}, q.a) : null, q.am ? eqImg(q.am) : null), h('div', {
          class: 'kp-row'
        }, button(t('أضف إلى الورقة', 'Add to paper'), function () {
          return add(q);
        }, 'kp-go'), q.mine !== undefined ? button(t('حذف من البنك', 'Delete from bank'), function () {
          mine.splice(q.mine, 1);
          save_('kp-mybank', mine);
          panel('bank');
        }) : null));
      }))));
      var n = {
        g: pick.g,
        l: pick.l,
        t: '',
        a: '',
        eq: false
      };
      m.append(h('details', {}, h('summary', {}, t('＋ أضف سؤالًا من إعدادك إلى البنك', '＋ Add your own question to the bank')), h('div', {
        class: 'kp-row'
      }, field(t('الصف (رقم)', 'Grade (number)'), n.g, function (v) {
        return n.g = v;
      }), field(t('الدرس', 'Lesson'), n.l, function (v) {
        return n.l = v;
      }), field(t('نص السؤال', 'Question text'), '', function (v) {
        return n.t = v;
      }, 'textarea'), field(t('الإجابة', 'Answer'), '', function (v) {
        return n.a = v;
      })), root.length ? h('label', {
        style: 'flex-direction:row'
      }, h('input', {
        type: 'checkbox',
        on: {
          onchange: function onchange(e) {
            return n.eq = e.target.checked;
          }
        }
      }), t('أرفق المعادلة المكتوبة الآن في اللوح', 'Attach the equation now on the board')) : null, button(t('حفظ في البنك', 'Save to bank'), function () {
        var g = String(parseInt(n.g.replace(/[٠-٩]/g, function (d) {
          return d.charCodeAt(0) - 1632;
        })) || '');
        if (!g || !n.l.trim() || !n.t.trim()) return alert(t('أدخل الصف والدرس ونص السؤال.', 'Enter grade, lesson and question.'));
        mine.push({
          lang: EN ? 'en' : 'ar',
          g: g,
          l: n.l.trim(),
          q: {
            t: n.t.trim(),
            a: n.a.trim(),
            m: n.eq ? clone(root) : null,
            marks: 2
          }
        });
        if (!save_('kp-mybank', mine)) return alert(t('امتلأت ذاكرة المتصفح.', 'Browser storage is full.'));
        pick = {
          g: g,
          l: n.l.trim()
        };
        panel('bank');
      }, 'kp-go')));
    },
    lib: function lib(m) {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var all, can, n, list, q, draw_, file, _t5;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              all = [];
              _context6.p = 1;
              _context6.n = 2;
              return tx('readonly', function (s) {
                return s.getAll();
              });
            case 2:
              all = _context6.v;
              _context6.n = 4;
              break;
            case 3:
              _context6.p = 3;
              _t5 = _context6.v;
              m.append(h('p', {}, t('هذا المتصفح لا يسمح بالتخزين. جرّب خارج وضع التصفح الخاص.', 'This browser does not allow storage. Try outside private mode.')));
              return _context6.a(2);
            case 4:
              can = active(), n = {
                name: '',
                folder: ''
              }, list = h('div');
              q = '';
              draw_ = function draw_() {
                return _callSpread(list.replaceChildren, list, _toConsumableArray(all.filter(function (x) {
                  return (x.name + ' ' + x.folder).includes(q);
                }).sort(function (a, b) {
                  return a.folder.localeCompare(b.folder);
                }).map(function (x) {
                  return h('div', {
                    class: 'kp-item'
                  }, h('b', {}, (x.folder ? x.folder + ' / ' : '') + x.name), h('img', {
                    src: x.u,
                    style: 'zoom:.34'
                  }), h('div', {
                    class: 'kp-row'
                  }, can ? button(t('فتح في اللوح', 'Open on board'), function () {
                    close();
                    load(JSON.parse(x.j));
                  }, 'kp-go') : null, button(t('حذف', 'Delete'), /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
                    return _regenerator().w(function (_context3) {
                      while (1) switch (_context3.n) {
                        case 0:
                          if (confirm(t('هل تريد الحذف؟', 'Delete?'))) {
                            _context3.n = 1;
                            break;
                          }
                          return _context3.a(2);
                        case 1:
                          _context3.n = 2;
                          return tx('readwrite', function (s) {
                            return s.delete(x.id);
                          });
                        case 2:
                          panel('lib');
                        case 3:
                          return _context3.a(2);
                      }
                    }, _callee3);
                  })))));
                })));
              };
              file = h('input', {
                type: 'file',
                accept: '.json,application/json',
                on: {
                  onchange: function () {
                    var _onchange = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e) {
                      var data, good, _t, _t2, _t3;
                      return _regenerator().w(function (_context4) {
                        while (1) switch (_context4.p = _context4.n) {
                          case 0:
                            _context4.p = 0;
                            _t = JSON;
                            _t2 = _t.parse;
                            _context4.n = 1;
                            return fileText(e.target.files[0]);
                          case 1:
                            data = _t2.call(_t, _context4.v);
                            good = data.filter(function (x) {
                              return x && typeof x.name === 'string' && typeof x.folder === 'string' && /^data:image\/png;base64,/.test(x.u) && _validEq(JSON.parse(x.j));
                            });
                            _context4.n = 2;
                            return tx('readwrite', function (s) {
                              good.forEach(function (x) {
                                return s.add({
                                  name: x.name,
                                  folder: x.folder,
                                  j: x.j,
                                  u: x.u
                                });
                              });
                            });
                          case 2:
                            panel('lib');
                            _context4.n = 4;
                            break;
                          case 3:
                            _context4.p = 3;
                            _t3 = _context4.v;
                            alert(t('الملف غير صالح.', 'Invalid file.'));
                          case 4:
                            return _context4.a(2);
                        }
                      }, _callee4, null, [[0, 3]]);
                    }));
                    function onchange(_x0) {
                      return _onchange.apply(this, arguments);
                    }
                    return onchange;
                  }()
                }
              });
              if (can) m.append(h('div', {
                class: 'kp-row'
              }, field(t('اسم المعادلة', 'Equation name'), '', function (v) {
                return n.name = v;
              }), field(t('المجلد (الصف أو الدرس)', 'Folder (grade or lesson)'), '', function (v) {
                return n.folder = v;
              }), button(t('احفظ معادلة اللوح', 'Save board equation'), /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                var _t4;
                return _regenerator().w(function (_context5) {
                  while (1) switch (_context5.p = _context5.n) {
                    case 0:
                      if (root.length) {
                        _context5.n = 1;
                        break;
                      }
                      return _context5.a(2, alert(t('اللوح فارغ. اكتب معادلة أولًا.', 'The board is empty. Write an equation first.')));
                    case 1:
                      _context5.p = 1;
                      _context5.n = 2;
                      return tx('readwrite', function (s) {
                        return s.add({
                          name: n.name.trim() || t('معادلة', 'Equation'),
                          folder: n.folder.trim(),
                          j: JSON.stringify(root),
                          u: url()
                        });
                      });
                    case 2:
                      panel('lib');
                      _context5.n = 4;
                      break;
                    case 3:
                      _context5.p = 3;
                      _t4 = _context5.v;
                      alert(t('تعذّر الحفظ.', 'Could not save.'));
                    case 4:
                      return _context5.a(2);
                  }
                }, _callee5, null, [[1, 3]]);
              })), 'kp-go')));else m.append(h('p', {}, t('انتهى اشتراكك. يمكنك تنزيل نسخة احتياطية من مكتبتك، ويلزم التجديد لفتحها والإضافة إليها.', 'Your subscription ended. You can back up your library; renew to open and add.')));
              m.append(h('div', {
                class: 'kp-row'
              }, field(t('بحث', 'Search'), '', function (v) {
                q = v;
                draw_();
              }), button(t('نسخة احتياطية', 'Back up'), function () {
                return download(new Blob([JSON.stringify(all.map(function (_ref16) {
                  var id = _ref16.id,
                    x = _objectWithoutProperties(_ref16, _excluded);
                  return x;
                }))], {
                  type: 'application/json'
                }), 'khattat-library.json');
              }), can ? h('label', {}, t('استرجاع نسخة', 'Restore a backup'), file) : null), h('p', {}, t('عدد المعادلات: ', 'Equations: ') + num(all.length)), list);
              draw_();
            case 5:
              return _context6.a(2);
          }
        }, _callee6, null, [[1, 3]]);
      }))();
    }
  };
  refresh();
})();
