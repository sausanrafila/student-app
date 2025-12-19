class Analyzer {
    calculate() {
      throw new Error("Method must be implemented");
    }
  }
  
  class MovingAverageAnalyzer extends Analyzer {
    calculate(scores) {
      const total = scores.reduce((sum, s) => sum + s, 0);
      return total / scores.length;
    }
  
    recommendation(avg) {
      return avg >= 75 ? "LULUS" : "TIDAK LULUS";
    }
  }
  
  module.exports = MovingAverageAnalyzer;
  