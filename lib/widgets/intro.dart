import 'dart:math' as math;
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/widgets.dart';

import '../theme/colors.dart';
import '../theme/typography.dart';

class _Particle {
  _Particle(
    this.start,
    this.target,
    this.delay,
    this.swirl,
    this.phase,
    this.drift,
    this.white,
  );
  final Offset start, target, drift;
  final double delay, swirl, phase;
  final bool white;
}

class NameIntro extends StatefulWidget {
  const NameIntro({
    super.key,
    required this.text,
    required this.onReveal,
    required this.onDone,
  });

  final String text;
  final VoidCallback onReveal;
  final VoidCallback onDone;

  @override
  State<NameIntro> createState() => _NameIntroState();
}

class _NameIntroState extends State<NameIntro>
    with SingleTickerProviderStateMixin {
  static const _total = 3.6;
  static const _revealAt = 2.7;

  late final AnimationController _c = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 3600),
  );
  List<_Particle> _particles = const [];
  bool _building = false;
  bool _revealed = false;
  bool _finished = false;

  @override
  void initState() {
    super.initState();
    _c.addListener(() {
      if (!_revealed && _c.value * _total >= _revealAt) _reveal();
    });
    _c.addStatusListener((s) {
      if (s == AnimationStatus.completed) _finish();
    });
  }

  void _reveal() {
    if (_revealed) return;
    _revealed = true;
    widget.onReveal();
  }

  void _finish() {
    if (_finished) return;
    _finished = true;
    _reveal();
    widget.onDone();
  }

  Future<void> _build(Size size) async {
    _building = true;
    final fontSize = math.min(size.width * 0.13, 128.0);
    final tp = TextPainter(
      text: TextSpan(
        text: widget.text,
        style: AppText.heading().copyWith(
          fontSize: fontSize,
          color: const Color(0xFFFFFFFF),
        ),
      ),
      textDirection: TextDirection.ltr,
    )..layout();
    final w = tp.width.ceil() + 8;
    final h = tp.height.ceil() + 8;
    final recorder = ui.PictureRecorder();
    tp.paint(Canvas(recorder), const Offset(4, 4));
    final image = await recorder.endRecording().toImage(w, h);
    final ByteData? data = await image.toByteData(
      format: ui.ImageByteFormat.rawRgba,
    );
    if (data == null || !mounted) return;
    final random = math.Random(11);
    final step = math.max(2, (fontSize / 30).round());
    final origin = Offset((size.width - w) / 2, (size.height - h) / 2);
    final targets = <Offset>[];
    for (var y = 0; y < h; y += step) {
      for (var x = 0; x < w; x += step) {
        if (data.getUint8((y * w + x) * 4 + 3) > 140) {
          targets.add(
            origin +
                Offset(
                  x + random.nextDouble() * 1.5,
                  y + random.nextDouble() * 1.5,
                ),
          );
        }
      }
    }
    targets.shuffle(random);
    final used = targets.take(1000);
    final particles = [
      for (final t in used)
        _Particle(
          Offset(
            random.nextDouble() * size.width,
            random.nextDouble() * size.height,
          ),
          t,
          random.nextDouble() * 0.5,
          (random.nextDouble() - 0.5) * 220,
          random.nextDouble() * math.pi * 2,
          Offset(random.nextDouble() - 0.5, random.nextDouble()),
          random.nextDouble() < 0.35,
        ),
    ];
    if (!mounted) return;
    setState(() => _particles = particles);
    _c.forward();
  }

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final size = constraints.biggest;
        if (!_building && size.width > 0 && size.height > 0) _build(size);
        return GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: _finish,
          child: CustomPaint(
            size: size,
            painter: _IntroPainter(_c, _particles),
          ),
        );
      },
    );
  }
}

class _IntroPainter extends CustomPainter {
  _IntroPainter(this.animation, this.particles) : super(repaint: animation);

  final Animation<double> animation;
  final List<_Particle> particles;

  @override
  void paint(Canvas canvas, Size size) {
    if (particles.isEmpty) return;
    final t = animation.value * _NameIntroState._total;
    final dissolve = ((t - 2.6) / 0.9).clamp(0.0, 1.0);
    final alpha =
        (1 - dissolve) * Curves.easeIn.transform((t / 0.8).clamp(0.0, 1.0));
    final whites = <Offset>[];
    final greens = <Offset>[];
    for (final p in particles) {
      final g = ((t - p.delay) / 1.5).clamp(0.0, 1.0);
      final e = Curves.easeInOutCubic.transform(g);
      var pos = Offset.lerp(p.start, p.target, e)!;
      pos += Offset(
        math.sin(p.phase) * p.swirl * (1 - e) * e * 2,
        math.cos(p.phase) * p.swirl * (1 - e) * e * 2,
      );
      if (t > 1.9) {
        pos += Offset(
          math.sin(t * 6 + p.phase) * 0.8,
          math.cos(t * 5 + p.phase) * 0.8,
        );
      }
      if (dissolve > 0) {
        pos += Offset(
          p.drift.dx * dissolve * 80,
          -dissolve * dissolve * 140 - p.drift.dy * dissolve * 40,
        );
      }
      (p.white ? whites : greens).add(pos);
    }
    final paint = Paint()
      ..strokeWidth = 2.6
      ..strokeCap = StrokeCap.round;
    canvas.drawPoints(
      ui.PointMode.points,
      whites,
      paint..color = AppColors.white.withValues(alpha: alpha),
    );
    canvas.drawPoints(
      ui.PointMode.points,
      greens,
      paint..color = AppColors.accent.withValues(alpha: alpha),
    );
  }

  @override
  bool shouldRepaint(covariant _IntroPainter oldDelegate) =>
      oldDelegate.particles != particles;
}
