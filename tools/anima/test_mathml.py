"""Run with python -B tools/anima/test_mathml.py."""
import unittest

from mathml import native_math


class NegatedRelations(unittest.TestCase):
    def test_negation_belongs_to_base_operator(self):
        for tag, scripts, tex in (("msub", "<mn>0</mn>", "_0"), ("msup", "<mi>p</mi>", "^p"),
                                  ("msubsup", "<mn>0</mn><mi>p</mi>", "_0^p")):
            with self.subTest(tag=tag):
                source = (r'<math><semantics><mrow><mo>)</mo>'
                          f'<mi mathvariant="normal">\u0338</mi><{tag}><mo>∼</mo>{scripts}</{tag}>'
                          r'</mrow><annotation encoding="application/x-tex">'
                          rf'\not\sim{tex}</annotation></semantics></math>')
                result = native_math(source)
                self.assertIn(f'<mo>)</mo><{tag}><mo>≁</mo>{scripts}</{tag}>', result)
                self.assertIn(rf'\not\sim{tex}</annotation>', result)
                self.assertEqual(native_math(result), result)

    def test_combined_slash_and_plain_operator(self):
        source = '<math><mo>⊆\u0338</mo><mo>≅\u0338</mo><mo>⊆</mo></math>'
        self.assertEqual(native_math(source), '<math><mo>⊈</mo><mo>≇</mo><mo>⊆</mo></math>')

    def test_do_not_move_slash_onto_an_operand(self):
        source = '<math><mi mathvariant="normal">\u0338</mi><msub><mi>x</mi><mn>0</mn></msub></math>'
        self.assertEqual(native_math(source), source)


if __name__ == "__main__":
    unittest.main()
