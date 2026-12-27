import 'dart:math' as math;

import 'package:flutter/scheduler.dart';
import 'package:flutter/widgets.dart';

import '../theme/colors.dart';

bool _reduceMotion(BuildContext context) =>
    MediaQuery.disableAnimationsOf(context);

class InkHeadline extends StatefulWidget {
  const InkHeadline({
    super.key,
    required this.text,
    required this.style,
    required this.color,
    this.play = true,
  });

  final String text;
  final TextStyle style;
  final Color color;
  final bool play;

  @override
  State<InkHeadline> createState() => _InkHeadlineState();
}

class _InkHeadlineState extends State<InkHeadline>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 2200),
  );

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _maybeStart();
  }

  @override
  void didUpdateWidget(InkHeadline oldWidget) {
    super.didUpdateWidget(oldWidget);
    _maybeStart();
  }

  void _maybeStart() {
    if (_reduceMotion(context)) {
      _controller.value = 1;
    } else if (widget.play &&
        !_controller.isAnimating &&
        _controller.value == 0) {
      _controller.forward();
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final words = widget.text.split(' ');
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final t = _controller.value;
        final n = words.length;
        return Text.rich(
          TextSpan(
            children: [
              for (var i = 0; i < n; i++)
                TextSpan(
                  text: i == n - 1 ? words[i] : '${words[i]} ',
                  style: widget.style.copyWith(
                    color: widget.color.withValues(
                      alpha: Curves.easeOut.transform(
                        ((t - (i / n) * 0.7) / 0.3).clamp(0.0, 1.0),
                      ),
                    ),
                  ),
                ),
            ],
          ),
        );
      },
    );
  }
}

class _Ambient {
  _Ambient(math.Random r)
    : x = r.nextDouble(),
      y0 = r.nextDouble(),
      speed = 0.012 + r.nextDouble() * 0.03,
      sway = 0.4 + r.nextDouble() * 0.8,
      amp = 6 + r.nextDouble() * 14,
      phase = r.nextDouble() * math.pi * 2,
      twinkle = 0.8 + r.nextDouble() * 1.6,
      radius = 1 + r.nextDouble() * 1.6,
      white = r.nextDouble() < 0.35;

  final double x, y0, speed, sway, amp, phase, twinkle, radius;
  final bool white;
}

class _Spark {
  _Spark(this.x, this.y, this.vx, this.vy, this.radius, this.white);
  double x, y, vx, vy, life = 1;
  final double radius;
  final bool white;
}

class _SparkPainter extends CustomPainter {
  _SparkPainter(this.field) : super(repaint: field);

  final _SparkField field;

  @override
  void paint(Canvas canvas, Size size) {
    final glow = Paint()
      ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 4);
    final core = Paint();
    for (final p in field.ambient) {
      final y = ((p.y0 - field.time * p.speed) % 1) * size.height;
      final x =
          p.x * size.width + math.sin(field.time * p.sway + p.phase) * p.amp;
      final a =
          0.2 + 0.5 * (0.5 + 0.5 * math.sin(field.time * p.twinkle + p.phase));
      final c = p.white ? AppColors.white : AppColors.accent;
      canvas.drawCircle(
        Offset(x, y),
        p.radius * 3,
        glow..color = c.withValues(alpha: a * 0.5),
      );
      canvas.drawCircle(
        Offset(x, y),
        p.radius,
        core..color = c.withValues(alpha: a),
      );
    }
    for (final s in field.trail) {
      final c = s.white ? AppColors.white : AppColors.accent;
      final a = s.life.clamp(0.0, 1.0);
      canvas.drawCircle(
        Offset(s.x, s.y),
        s.radius * 3,
        glow..color = c.withValues(alpha: a * 0.5),
      );
      canvas.drawCircle(
        Offset(s.x, s.y),
        s.radius,
        core..color = c.withValues(alpha: a),
      );
    }
  }

  @override
  bool shouldRepaint(covariant _SparkPainter oldDelegate) => false;
}

class _SparkField extends ChangeNotifier {
  final _random = math.Random(7);
  late final List<_Ambient> ambient = List.generate(
    30,
    (_) => _Ambient(_random),
  );
  final List<_Spark> trail = [];
  double time = 0;
  Offset? _last;

  void tick(double dt) {
    time += dt;
    for (final s in trail) {
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy += 30 * dt;
      s.life -= dt * 1.3;
    }
    trail.removeWhere((s) => s.life <= 0);
    notifyListeners();
  }

  void wand(Offset pos) {
    final last = _last;
    _last = pos;
    if (last != null && (pos - last).distance < 10) return;
    for (var i = 0; i < 2; i++) {
      if (trail.length >= 80) trail.removeAt(0);
      trail.add(
        _Spark(
          pos.dx + (_random.nextDouble() - 0.5) * 8,
          pos.dy + (_random.nextDouble() - 0.5) * 8,
          (_random.nextDouble() - 0.5) * 50,
          -10 - _random.nextDouble() * 40,
          1.2 + _random.nextDouble() * 1.8,
          _random.nextDouble() < 0.4,
        ),
      );
    }
  }

  void leave() => _last = null;
}

class MagicSparks extends StatefulWidget {
  const MagicSparks({super.key, required this.child});

  final Widget child;

  @override
  State<MagicSparks> createState() => _MagicSparksState();
}

class _MagicSparksState extends State<MagicSparks>
    with SingleTickerProviderStateMixin {
  final _field = _SparkField();
  late final Ticker _ticker = createTicker(_onTick);
  Duration _prev = Duration.zero;
  bool _enabled = false;

  void _onTick(Duration elapsed) {
    final dt = ((elapsed - _prev).inMicroseconds / 1e6).clamp(0.0, 0.05);
    _prev = elapsed;
    _field.tick(dt);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final enabled = !_reduceMotion(context);
    if (enabled == _enabled) return;
    _enabled = enabled;
    if (enabled) {
      _prev = Duration.zero;
      _ticker.start();
    } else {
      _ticker.stop();
    }
  }

  @override
  void dispose() {
    _ticker.dispose();
    _field.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onHover: _enabled ? (e) => _field.wand(e.localPosition) : null,
      onExit: (_) => _field.leave(),
      child: Stack(
        children: [
          if (_enabled)
            Positioned.fill(
              child: IgnorePointer(
                child: RepaintBoundary(
                  child: CustomPaint(painter: _SparkPainter(_field)),
                ),
              ),
            ),
          widget.child,
        ],
      ),
    );
  }
}

class FadeUp extends StatefulWidget {
  const FadeUp({
    super.key,
    required this.play,
    required this.delay,
    required this.child,
  });

  final bool play;
  final Duration delay;
  final Widget child;

  @override
  State<FadeUp> createState() => _FadeUpState();
}

class _FadeUpState extends State<FadeUp> with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 650),
  );
  bool _scheduled = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _maybeStart();
  }

  @override
  void didUpdateWidget(FadeUp oldWidget) {
    super.didUpdateWidget(oldWidget);
    _maybeStart();
  }

  void _maybeStart() {
    if (_reduceMotion(context)) {
      _controller.value = 1;
      return;
    }
    if (!widget.play || _scheduled) return;
    _scheduled = true;
    Future<void>.delayed(widget.delay, () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      child: widget.child,
      builder: (context, child) {
        final v = Curves.easeOutCubic.transform(_controller.value);
        return Opacity(
          opacity: v,
          child: Transform.translate(
            offset: Offset(0, (1 - v) * 16),
            child: child,
          ),
        );
      },
    );
  }
}
